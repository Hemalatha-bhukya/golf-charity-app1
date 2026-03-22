'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import ScoreForm from '../components/ScoreForm'
import ScoreList from '../components/ScoreList'
import { countMatches, getMatchResult } from '../lib/drawLogic'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
    }

    getUser()
  }, [])

  // 🔥 MATCH CHECK FUNCTION (UPDATED WITH WINNER SAVE)
  const checkMatches = async () => {
    if (!user) return

    // Get user scores
    const { data: scoresData } = await supabase
      .from('scores')
      .select('score')
      .eq('user_id', user.id)

    const userScores = scoresData?.map((s) => s.score) || []

    // Get latest draw
    const { data: drawData } = await supabase
      .from('draws')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(1)

    const drawNumbers = drawData?.[0]?.numbers || []

    const matchCount = countMatches(userScores, drawNumbers)

    const result = getMatchResult(matchCount)

    // 🔥 NEW: SAVE WINNER (only if 3 or more matches)
    if (matchCount >= 3) {
      await supabase.from('winners').insert({
        user_id: user.id,
        matches: matchCount,
        result,
        draw_numbers: drawNumbers
      })
    }

    alert(`Matches: ${matchCount} → ${result}`)
  }

  if (!user) return <p className="text-white">Loading...</p>

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-3xl mb-6 font-bold">Dashboard</h1>

      {/* Score Input */}
      <div className="bg-gray-900 p-4 rounded-lg shadow-md">
        <h2 className="text-lg mb-2">Add Your Score</h2>
        <ScoreForm userId={user.id} />
      </div>

      {/* Score List */}
      <div className="mt-6">
        <ScoreList userId={user.id} />
      </div>

      {/* 🔥 Check Matches Button */}
      <button
        onClick={checkMatches}
        className="bg-yellow-500 px-4 py-2 mt-6 rounded text-black hover:bg-yellow-600"
      >
        Check Matches
      </button>
    </div>
  )
}