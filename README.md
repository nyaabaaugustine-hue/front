# decon-front

Frontend for the Degoony Evergreen Fleet Dashboard.

## Stack
- React 18 + TypeScript
- Vite 6
- Tailwind CSS 3
- shadcn/ui components
- Deployed on Vercel

## Local Development
```bash
npm install
cp .env.local.example .env.local  # set VITE_API_URL
npm run dev
```

## Environment Variables
- `VITE_API_URL` — Backend API URL (e.g. `https://decon-fleet-api.onrender.com`)

## Deployment
Connected to Vercel. Push to `main` to deploy.
