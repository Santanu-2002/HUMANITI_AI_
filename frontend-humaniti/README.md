# Humaniti frontend

Replace the original frontend-humaniti directory with this folder. Keep the backend unchanged. Run `npm install` then `npm run dev`. Start the existing backend on port 8000. The Vite proxy forwards `/api` to it. Run `npm run build` for the existing FastAPI static hosting configuration.

The dashboard uses the original POST /api/assess multipart contract. Browser video preview depends on browser codec support; the server can still process supported formats. No recording is embedded in this package. The backend does not provide progress events, so loading is indeterminate. The app is a single dashboard, without artificial routes or mock assessment results.
