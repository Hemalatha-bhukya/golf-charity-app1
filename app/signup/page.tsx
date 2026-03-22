'use client'

import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function SignupPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSignup = async () => {
    console.log("Signup clicked")

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    console.log("DATA:", data)
    console.log("ERROR:", error)

    if (error) {
      alert(error.message)
      return
    }

    // ✅ Save user in custom users table
    if (data.user) {
      const { error: dbError } = await supabase.from('users').insert({
        id: data.user.id,
        email: data.user.email,
        subscription_status: 'inactive',
        charity_percentage: 10,
      })

      if (dbError) {
        console.log("DB ERROR:", dbError)
        alert("User created but DB insert failed")
        return
      }
    }

    alert('Signup successful & user saved!')
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
      <h1 className="text-3xl mb-4">Signup</h1>

      <input
        className="p-2 mb-2 text-black rounded"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="p-2 mb-4 text-black rounded"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600"
        onClick={handleSignup}
      >
        Signup
      </button>
    </div>
  )
}