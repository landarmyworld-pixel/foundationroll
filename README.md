# Plata Roll Pro

A shipment tracking system built with TanStack Start and deployed on Netlify. It allows admins to create shipments with auto-generated tracking IDs and lets customers track their packages in real time.

## Features

- **Package Tracking** — Enter a tracking ID to see the current status and a visual progress timeline
- **Admin Panel** — Create new shipments with a customer name and initial status; update status as a shipment progresses
- **Persistent Storage** — Shipment data is stored in Netlify Blobs, surviving redeployments

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router |
| Build | Vite |
| Styling | Tailwind CSS 4 |
| Storage | Netlify Blobs |
| Language | TypeScript (strict mode) |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> **Note:** Netlify Blobs requires a deployed Netlify site for local persistence. Run via the Netlify CLI for full local emulation:
> ```bash
> npx netlify dev
> ```

## Routes

| Route | Description |
|-------|-------------|
| `/` | Track a shipment by ID |
| `/admin` | Create shipments and update their status |

## Shipment Statuses

1. Order Created
2. In Transit
3. Out for Delivery
4. Delivered
