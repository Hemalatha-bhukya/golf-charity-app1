import { supabase } from './supabaseClient'

export async function addScore(userId: string, score: number) {
  // insert score
  await supabase.from('scores').insert({
    user_id: userId,
    score,
  })

  // get all scores
  const { data } = await supabase
    .from('scores')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: false })

  // keep only latest 5
  if (data && data.length > 5) {
    const extra = data.slice(5)

    for (let s of extra) {
      await supabase.from('scores').delete().eq('id', s.id)
    }
  }
}