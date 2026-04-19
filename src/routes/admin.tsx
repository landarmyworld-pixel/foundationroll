import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { createShipment, updateShipment } from '@/lib/shipments'

export const Route = createFileRoute('/admin')({
  component: AdminPage,
})

const STATUSES = ['Order Created', 'In Transit', 'Out for Delivery', 'Delivered']

function AdminPage() {
  const [customer, setCustomer] = useState('')
  const [status, setStatus] = useState(STATUSES[0])
  const [newId, setNewId] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)

  const [updateId, setUpdateId] = useState('')
  const [updateStatus, setUpdateStatus] = useState(STATUSES[0])
  const [updateMsg, setUpdateMsg] = useState<string | null>(null)
  const [updating, setUpdating] = useState(false)

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    if (!customer.trim()) return
    setCreating(true)
    setNewId(null)
    try {
      const res = await createShipment({ data: { customer: customer.trim(), status } })
      setNewId(res.id)
      setCustomer('')
    } finally {
      setCreating(false)
    }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!updateId.trim()) return
    setUpdating(true)
    setUpdateMsg(null)
    try {
      const res = await updateShipment({ data: { id: updateId.trim(), status: updateStatus } })
      setUpdateMsg(res.success ? 'Status updated successfully.' : 'Shipment not found.')
    } finally {
      setUpdating(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800 bg-slate-900">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📦</span>
            <span className="text-xl font-bold">Plata Roll Pro</span>
          </div>
          <Link
            to="/"
            className="text-sm text-slate-400 hover:text-white transition-colors"
          >
            ← Track Package
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-16 space-y-10">
        <div>
          <h1 className="text-3xl font-bold mb-1">Admin Panel</h1>
          <p className="text-slate-400">Create and update shipments</p>
        </div>

        {/* Create Shipment */}
        <section className="bg-slate-900 border border-slate-800 rounded-xl p-8">
          <h2 className="text-xl font-semibold mb-6">Create Shipment</h2>
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Customer Name</label>
              <input
                type="text"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                placeholder="Enter customer name"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">Initial Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={creating}
              className="w-full bg-green-600 hover:bg-green-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              {creating ? 'Creating…' : 'Generate Tracking ID'}
            </button>
          </form>

          {newId && (
            <div className="mt-5 bg-green-500/10 border border-green-500/30 rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">New Tracking ID</p>
                <p className="font-mono font-bold text-xl text-green-400">{newId}</p>
              </div>
              <button
                onClick={() => navigator.clipboard.writeText(newId)}
                className="text-xs text-slate-400 hover:text-white border border-slate-700 rounded px-3 py-1 transition-colors"
              >
                Copy
              </button>
            </div>
          )}
        </section>

        {/* Update Status */}
        <section className="bg-slate-900 border border-slate-800 rounded-xl p-8">
          <h2 className="text-xl font-semibold mb-6">Update Shipment Status</h2>
          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="block text-sm text-slate-400 mb-1">Tracking ID</label>
              <input
                type="text"
                value={updateId}
                onChange={(e) => setUpdateId(e.target.value)}
                placeholder="e.g. PR123456"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-slate-400 mb-1">New Status</label>
              <select
                value={updateStatus}
                onChange={(e) => setUpdateStatus(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              disabled={updating}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              {updating ? 'Updating…' : 'Update Status'}
            </button>
          </form>

          {updateMsg && (
            <div className={`mt-5 rounded-lg p-4 text-sm ${
              updateMsg.includes('successfully')
                ? 'bg-green-500/10 border border-green-500/30 text-green-300'
                : 'bg-red-500/10 border border-red-500/30 text-red-300'
            }`}>
              {updateMsg}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
