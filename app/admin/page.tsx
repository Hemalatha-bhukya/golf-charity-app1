'use client'

import { generateDraw } from '../lib/drawLogic'
import { supabase } from '../lib/supabaseClient'

export default function AdminPage() {

  const runDraw = async () => {
    const numbers = generateDraw()

    const { error } = await supabase.from('draws').insert({
      numbers
    })

    if (error) {
      alert("Error creating draw")
      console.log(error)
      return
    }

    alert("Draw created: " + numbers.join(', '))
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
      <h1 className="text-3xl mb-6 font-bold">Admin Panel</h1>

      <button
        onClick={runDraw}
        className="bg-red-500 px-6 py-3 rounded text-white hover:bg-red-600"
      >
        Run Draw
      </button>
    </div>
  )
}