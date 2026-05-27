import { supabase } from "@/lib/supabase"

export default async function TestPage() {
  // This fetches data from your bookings table using the client we built in lib
  const { data, error } = await supabase.from('bookings').select('*')

  if (error) {
    return <div className="p-8 text-red-500">Error: {error.message}</div>
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Supabase Connection Test</h1>
      <p className="text-green-600 font-medium mb-4">✓ Successfully connected to Supabase!</p>
      <h2 className="text-lg font-semibold mb-2">Data retrieved:</h2>
      <pre className="bg-gray-100 p-4 rounded text-sm">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  )
}