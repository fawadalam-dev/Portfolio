# Fawad Alam — Portfolio

A responsive React portfolio with a Vite frontend and an Express/Mongoose API. Project descriptions and profile details are kept conservative; unprovided email addresses, project demos, and source-code links are not fabricated.

## Requirements

- Node.js 20 or newer and npm
- MongoDB Atlas (optional for storing contact messages)
- SMTP credentials to deliver contact-form messages

## Run locally on Windows

Open two PowerShell terminals in the `Portfolio` project folder.

### 1. Start the API

```powershell
cd backend
Copy-Item .env.example .env
npm install
```

Edit `backend\.env` and set your email provider values. Set `MONGO_URI` if you want contact messages persisted in MongoDB; the projects and health endpoints work without it.

```powershell
npm run dev
```

The API listens at `http://localhost:5000`.

### 2. Start the frontend

In the other terminal:

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). Vite proxies `/api` requests to `http://localhost:5000` by default.

### API endpoints

- `GET /api/health` — API health status
- `GET /api/projects` — featured project content
- `POST /api/contact` — validates a contact message and emails it; also stores it if MongoDB is connected

Contact submissions are limited to five per IP per 15 minutes. A hidden honeypot field provides basic spam protection. Secrets are read only by the backend from environment variables.

## Environment variables

Copy the included examples and set real values in local `.env` files; never commit those files.

### `backend/.env`

- `PORT` — API port (default `5000`)
- `NODE_ENV` — set to `production` when deployed
- `FRONTEND_URL` — allowed frontend origin; multiple exact origins may be comma-separated
- `MONGO_URI` — MongoDB Atlas connection string; optional if message storage is not needed
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` — outbound SMTP connection
- `CONTACT_TO` — inbox receiving contact submissions
- `CONTACT_FROM` — verified sender address for your SMTP provider

### `frontend/.env`

- `VITE_API_URL` — deployed API origin, e.g. `https://your-api.onrender.com`; leave blank locally to use Vite's proxy
- `VITE_API_PROXY_TARGET` — local API proxy target (default `http://localhost:5000`)

## Production deployment

### Backend — Render

1. Create a Node.js web service from the repository and set its root directory to `backend`.
2. Use `npm install` as the build command and `npm start` as the start command.
3. Configure the backend environment variables above in Render's environment settings. Use your exact Vercel site origin in `FRONTEND_URL`.
4. Create a MongoDB Atlas database if you want message storage. Add the Render service's outbound IP/network access as required by your Atlas policy, then put the connection string in `MONGO_URI`.
5. Add SMTP credentials from a provider that permits application email. Configure a verified sender as `CONTACT_FROM`.
6. Confirm `https://your-api.onrender.com/api/health` and `/api/projects` return JSON.

### Frontend — Vercel

1. Import the repository in Vercel and set the project root directory to `frontend`.
2. Use `npm run build` as the build command and `dist` as the output directory.
3. Set `VITE_API_URL` to the deployed backend origin (without an `/api` suffix), for example `https://your-api.onrender.com`.
4. Redeploy after setting environment variables.

The included Vite proxy is for local development; production API requests use `VITE_API_URL`. Keep SMTP and MongoDB credentials exclusively in backend environment settings.

## Resume

The **Download resume** action creates a downloadable PDF in the browser with the supplied profile, project, education, and skills information. Update the profile content in `frontend/src/data/` before publishing if any details need correction.
