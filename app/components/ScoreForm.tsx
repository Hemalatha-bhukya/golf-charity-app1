'use client'

import { useState } from 'react'
import { addScore } from '../lib/scoreLogic'

export default function ScoreForm({ userId }: { userId: string }) {
  const [score, setScore] = useState('')

  const handleSubmit = async () => {
    if (!score) {
      alert("Enter score")
      return
    }

    await addScore(userId, Number(score))
    alert('Score added')
    setScore('')
  }

  return (
    <div className="flex items-center gap-3 mt-4">
      <input
        value={score}
        placeholder="Enter score (1-45)"
        onChange={(e) => setScore(e.target.value)}
        className="p-2 rounded bg-white text-black border border-gray-300 w-48"
      />

      <button
        onClick={handleSubmit}
        className="bg-green-500 px-4 py-2 rounded text-white hover:bg-green-600"
      >
        Add Score
      </button>
    </div>
  )
}