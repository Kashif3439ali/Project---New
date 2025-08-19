import { useMemo, useState } from 'react'

function Card({ children }) {
  return (
    <div className="rounded-2xl shadow-sm border border-gray-200 bg-white p-6">{children}</div>
  )
}

export default function App() {
  const [a, setA] = useState(2)
  const [b, setB] = useState(2)
  const result = useMemo(() => Number(a || 0) + Number(b || 0), [a, b])

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900">
      <header className="sticky top-0 z-10 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-9 rounded-2xl bg-gray-900 text-white grid place-items-center font-bold">∑</div>
            <div>
              <h1 className="text-lg font-semibold leading-tight">Starter Calculator</h1>
              <p className="text-xs text-gray-500">React + Tailwind + Vite</p>
            </div>
          </div>
          <a href="https://vercel.com" target="_blank" className="text-xs underline">Deploy on Vercel</a>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-10 space-y-6">
        <Card>
          <h2 className="text-xl font-semibold mb-2">Adder</h2>
          <p className="text-sm text-gray-600 mb-4">Enter two numbers. This app is only for testing your pipeline.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="block">
              <div className="mb-1 text-sm font-medium text-gray-700">A</div>
              <input type="number" value={a} onChange={e => setA(e.target.value)} className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black/10" />
            </label>
            <label className="block">
              <div className="mb-1 text-sm font-medium text-gray-700">B</div>
              <input type="number" value={b} onChange={e => setB(e.target.value)} className="w-full rounded-xl border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black/10" />
            </label>
            <div className="flex flex-col">
              <div className="mb-1 text-sm font-medium text-gray-700">Result</div>
              <div className="rounded-xl border border-gray-200 px-3 py-2 bg-gray-50 min-h-[40px] flex items-center">
                <span className="text-lg font-semibold">{isNaN(result) ? '—' : result}</span>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-2">What to do next</h3>
          <ol className="list-decimal pl-5 text-sm text-gray-700 space-y-1">
            <li>Run <code className="px-1 rounded bg-gray-100">npm install</code> then <code className="px-1 rounded bg-gray-100">npm run dev</code>.</li>
            <li>Commit + push to GitHub.</li>
            <li>Import the repo in Vercel → Deploy.</li>
          </ol>
        </Card>
      </main>

      <footer className="max-w-3xl mx-auto px-4 py-10 text-center text-xs text-gray-500">
        Built for pipeline testing — no tracking.
      </footer>
    </div>
  )
}
