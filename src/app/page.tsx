'use client'
import { useState } from 'react'
export default function Home() {
  const [expr, setExpr] = useState('*/5 * * * *')
  const [result, setResult] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const decode = async () => {
    setLoading(true)
    const res = await fetch('/api/decode', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ expression: expr }) })
    const data = await res.json()
    setResult(data)
    setLoading(false)
  }
  const presets = ['* * * * *', '0 * * * *', '0 0 * * *', '0 0 * * 0', '*/5 * * * *', '0 9-17 * * 1-5']
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-2 bg-gradient-to-r from-yellow-400 to-amber-600 bg-clip-text text-transparent">Crontab</h1>
        <p className="text-gray-400 mb-8">Decode cron schedules</p>
        <div className="flex gap-2 mb-4">
          <input value={expr} onChange={e => setExpr(e.target.value)} placeholder="*/5 * * * *" className="flex-1 p-3 rounded-lg bg-white/10 border border-white/20 text-white font-mono placeholder-gray-500 focus:outline-none focus:border-yellow-500" />
          <button onClick={decode} disabled={loading} className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 rounded-lg font-semibold disabled:opacity-50 transition">{loading ? 'Decoding...' : 'Decode'}</button>
        </div>
        <div className="flex flex-wrap gap-2 mb-8">
          {presets.map((p, i) => (
            <button key={i} onClick={() => setExpr(p)} className="text-xs px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full transition">{p}</button>
          ))}
        </div>
        {result && (
          <div className="space-y-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h2 className="text-2xl font-bold text-yellow-300 mb-2">{result.human_readable}</h2>
              <p className="font-mono text-gray-400">{result.expression}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h3 className="font-semibold mb-3">Next 5 Runs</h3>
              {result.next_runs?.map((r: string, i: number) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-white/10 last:border-0">
                  <span className="w-6 h-6 bg-yellow-500/20 rounded-full flex items-center justify-center text-xs text-yellow-300">{i + 1}</span>
                  <span className="text-sm">{r}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
