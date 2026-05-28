# Snake Game (React + Express)

Modern Snake game with a React + Canvas frontend and a Node.js + Express backend for in-memory high scores.

## Folder Structure

```text
snake/
  client/
    src/
      components/
        GameCanvas.tsx
        GameControls.tsx
        GameOverOverlay.tsx
      hooks/
        useSnakeGame.ts
      types/
        game.ts
      utilities/
        api.ts
        audio.ts
        game.ts
      App.tsx
      main.tsx
      style.css
    index.html
    package.json
    tsconfig.json
    vite.config.ts
  server/
    index.js
    package.json
```

## Install Commands

From the project root:

```bash
cd client
npm install

cd ../server
npm install
```

## Run Locally

Use two terminals:

### Terminal 1 - Backend

```bash
cd server
npm run dev
```

Backend starts at `http://localhost:4000`.

### Terminal 2 - Frontend

```bash
cd client
npm run dev
```

Frontend starts at `http://localhost:5173` (default Vite port).

Optional: create `client/.env` if your API runs on another URL:

```bash
VITE_API_URL=http://localhost:4000
```

## API Endpoints

### `GET /scores`

Returns top high scores from memory.

Example:

```bash
curl http://localhost:4000/scores
```

### `POST /scores`

Stores a score entry.

Body requirements:

- `name`: string, 1-20 characters
- `score`: integer, `>= 0`

Example:

```bash
curl -X POST http://localhost:4000/scores \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Player\",\"score\":14}"
```

## Deploy to Render (Production)

Render does **not** accept ZIP/manual uploads. You must connect a Git provider (GitHub, GitLab, or Bitbucket — all free) **or** push Docker images. Both paths are pre-configured in this project.

### Option A — Git + Blueprint (recommended, ~5 min)

This project includes a `render.yaml` Blueprint that provisions both the static frontend and the API as a single stack.

1. Push the project to **any** Git provider Render supports:

   ```bash
   git init
   git add .
   git commit -m "Initial snake game"
   # then either:
   #   gh repo create snake --private --source=. --push        (GitHub)
   #   or push to a GitLab/Bitbucket remote
   ```

2. In the [Render dashboard](https://dashboard.render.com), click **New → Blueprint**, connect the repo, and Render reads `render.yaml` automatically.

3. Render will create two services:
   - `snake-api` → Node web service (Express)
   - `snake-client` → static site (Vite build output)

4. Fill in the two env vars Render prompts you for:
   - On `snake-client`: `VITE_API_URL` = `https://snake-api.onrender.com` (your API's live URL)
   - On `snake-api`: `ALLOWED_ORIGINS` = `https://snake-client.onrender.com` (your client's live URL, no trailing slash; comma-separate multiple)

5. Trigger a **Manual Deploy → Clear cache & deploy** on `snake-client` *after* setting `VITE_API_URL` (Vite bakes env vars in at build time).

6. Visit your client URL — done.

> Free static sites and free web services on Render are fine for this app. Note: free web services sleep after 15 min of inactivity and cold-start on the next request.

### Option B — Docker image (no GitHub at all)

If you really don't want a Git provider, deploy from Docker Hub.

1. Build & push the images locally:

   ```bash
   # API
   docker build -t <your-dockerhub-user>/snake-api ./server
   docker push <your-dockerhub-user>/snake-api

   # Client (VITE_API_URL must be the live API URL — it's baked in at build time)
   docker build \
     --build-arg VITE_API_URL=https://snake-api.onrender.com \
     -t <your-dockerhub-user>/snake-client ./client
   docker push <your-dockerhub-user>/snake-client
   ```

2. In Render: **New → Web Service → Deploy an existing image from a registry**, paste each image URL, and create two services. Set the same env vars as in Option A on the API service.

### Post-deploy checklist

- Open `https://<api>.onrender.com/health` → should return `{"status":"ok"}`.
- Open `https://<api>.onrender.com/scores` → should return `{"scores":[]}`.
- Play the game on the client URL; on game over, a score should be POSTed and appear in the leaderboard.
- If the leaderboard stays empty, check the browser network tab for CORS errors and verify `ALLOWED_ORIGINS` on the API matches the client URL exactly.

## Feature Notes

- React functional components + hooks
- HTML5 Canvas rendering
- Start + restart controls
- Score display and game-over overlay
- Keyboard arrow key movement
- Random food spawning
- Snake growth on food collision
- Wall and self collision detection
- Increasing difficulty (snake speed scales with score)
- Optional sound toggle using Web Audio API beeps
- Mobile-friendly touch controls

## Future Improvements

- Persist high scores with a database (SQLite/PostgreSQL)
- Add player name input and session stats
- Add pause/resume + game settings screen
- Add unit tests (game logic + API validation)
- Add multiplayer or AI mode
