# Title Suggester Web App

Basic full-stack web app that suggests titles for:
- Blog posts
- YouTube videos

You paste article content or a transcript, and the app returns ranked title ideas.

## Run locally

1. Open a terminal in the project folder:
   ```bash
   cd /Users/manuel/Documents/New\ project
   ```
2. Start the app:
   ```bash
   npm start
   ```
3. Open:
   ```
   http://localhost:3000
   ```

## How it works

- Frontend: HTML/CSS/JavaScript form (`/public`)
- Backend: Node.js HTTP server (`server.js`)
- Endpoint: `POST /api/suggest-titles`
- Logic: keyword extraction + title templates + scoring/ranking
