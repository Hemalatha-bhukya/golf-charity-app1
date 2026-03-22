'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function ScoreList({ userId }: { userId: string }) {
  const [scores, setScores] = useState<any[]>([])

  const fetchScores = async () => {
    const { data } = await supabase
      .from('scores')
      .select('*')
      .eq('user_id', userId)
      .order('date', { ascending: false })

    if (data) setScores(data)
  }

  useEffect(() => {
    fetchScores()
  }, [])

  return (
    <div className="mt-6">
      <h2 className="text-xl mb-2">Your Last 5 Scores</h2>

      <div className="flex gap-2">
        {scores.map((s, index) => (
          <div
            key={index}
            className="bg-gray-800 px-4 py-2 rounded"
          >
            {s.score}
          </div>
        ))}
      </div>
    </div>
  )
}