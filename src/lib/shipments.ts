import { createServerFn } from '@tanstack/react-start'
import { getStore } from '@netlify/blobs'
import { z } from 'zod'

function generateID() {
  return 'PR' + Math.floor(100000 + Math.random() * 900000)
}

function getShipmentsStore() {
  return getStore({ name: 'shipments', consistency: 'strong' })
}

export const createShipment = createServerFn({ method: 'POST' })
  .validator(
    z.object({
      customer: z.string().min(1),
      status: z.string().min(1),
    })
  )
  .handler(async ({ data }) => {
    const store = getShipmentsStore()
    const id = generateID()
    await store.setJSON(id, { customer: data.customer, status: data.status })
    return { id }
  })

export const getShipment = createServerFn({ method: 'GET' })
  .validator(z.object({ id: z.string() }))
  .handler(async ({ data }) => {
    const store = getShipmentsStore()
    const order = await store.get(data.id, { type: 'json' }) as {
      customer: string
      status: string
    } | null
    return order
  })

export const updateShipment = createServerFn({ method: 'POST' })
  .validator(
    z.object({
      id: z.string(),
      status: z.string().min(1),
    })
  )
  .handler(async ({ data }) => {
    const store = getShipmentsStore()
    const order = await store.get(data.id, { type: 'json' }) as {
      customer: string
      status: string
    } | null
    if (!order) return { success: false }
    await store.setJSON(data.id, { ...order, status: data.status })
    return { success: true }
  })
