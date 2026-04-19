import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { getShipment } from '@/lib/shipments'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const STATUS_COLORS: Record<string, string> = {
  'Order Created': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'In Transit': 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  'Out for Delivery': 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  'Delivered': 'bg-green-500/20 text-green-300 border-green-500/30',
}

const STATUS_STEPS = ['Order Created', 'In Transit', 'Out for Delivery', 'Delivered']

function HomePage() {
  const [trackId, setTrackId] = useState('')
  const [result, setResult] = useState<{
    customer: string
    status: string
  } | null | 'not-found'>(null)
  const [loading, setLoading] = useState(false)

  async function handleTrack(e: React.FormEvent) {
    e.preventDefault()
    if (!trackId.trim()) return
    setLoading(true)
    try {
      const data = await getShipment({ data: { id: trackId.trim() } })
      setResult(data ?? 'not-found')
    } finally {
      setLoading(false)
    }
  }

  const currentStep = result && result !== 'not-found'
    ? STATUS_STEPS.indexOf(result.status)
    : -1

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📦</span>
            <span className="text-xl font-bold">Plata Roll Pro</span>
          </div>
          <Link
            to="/admin"
            className="text-sm text-slate-400 hover:text-white transition-colors"
          >
            Admin →
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3">Track Your Shipment</h1>
          <p className="text-slate-400">Enter your tracking ID to see the latest status</p>
        </div>

        <form onSubmit={handleTrack} className="flex gap-3 mb-10">
          <input
            type="text"
            value={trackId}
            onChange={(e) => setTrackId(e.target.value)}
            placeholder="Enter Tracking ID (e.g. PR123456)"
            className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition-colors"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-green-600 hover:bg-green-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            {loading ? 'Tracking…' : 'Track'}
          </button>
        </form>

        {result === 'not-found' && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 text-center text-red-300">
            No shipment found for <strong>{trackId}</strong>. Check your tracking ID and try again.
          </div>
        )}

        {result && result !== 'not-found' && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-slate-400 text-sm mb-1">Tracking ID</p>
                <p className="font-mono font-bold text-lg">{trackId}</p>
              </div>
              <div className="text-right">
                <p className="text-slate-400 text-sm mb-1">Customer</p>
                <p className="font-semibold">{result.customer}</p>
              </div>
            </div>

            <div className="mb-6">
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium ${STATUS_COLORS[result.status] ?? 'bg-slate-700 text-white border-slate-600'}`}
              >
                <span className="w-2 h-2 rounded-full bg-current" />
                {result.status}
              </span>
            </div>

            <div className="relative">
              <div className="absolute top-3 left-3 right-3 h-0.5 bg-slate-700" />
              <div
                className="absolute top-3 left-3 h-0.5 bg-green-500 transition-all"
                style={{ width: currentStep >= 0 ? `${(currentStep / (STATUS_STEPS.length - 1)) * (100 - 2)}%` : '0%' }}
              />
              <div className="relative flex justify-between">
                {STATUS_STEPS.map((step, i) => (
                  <div key={step} className="flex flex-col items-center gap-2">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold z-10 ${
                        i <= currentStep
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'bg-slate-900 border-slate-600 text-slate-500'
                      }`}
                    >
                      {i <= currentStep ? '✓' : i + 1}
                    </div>
                    <span className={`text-xs text-center max-w-16 ${i <= currentStep ? 'text-green-400' : 'text-slate-500'}`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
