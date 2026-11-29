# Humaniti frontend

Run `npm ci` in this directory, then choose a development command.

- `npm run dev` forwards `/api` to the local FastAPI server on port 8000.
- `npm run dev:render` forwards `/api` to [the hosted Render backend](https://humaniti-ai.onrender.com). Uploads in this mode are sent to Render.

Run `npm run build` to produce the files served by FastAPI. The deployed frontend uses the API on the same origin.

The dashboard uses the original POST /api/assess multipart contract. Browser video preview depends on browser codec support; the server can still process supported formats. No recording is embedded in this package. The backend does not provide progress events, so loading is indeterminate. The app is a single dashboard, without artificial routes or mock assessment results.
