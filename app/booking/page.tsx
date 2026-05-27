"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"

export default function BookingPage() {
  const [name, setName] = useState("")

  async function submitForm() {
    await supabase.from("bookings").insert({
      full_name: name,
    })

    alert("Booking submitted")
  }

  return (
    <main className="p-10">
      <input
        className="border p-2 text-black"
        placeholder="Your Name"
        onChange={(e) => setName(e.target.value)}
      />

      <button
        onClick={submitForm}
        className="bg-black text-white px-4 py-2 ml-4"
      >
        Submit
      </button>
    </main>
  )
}