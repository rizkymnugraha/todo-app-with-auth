# Todo App with Auth — Project Knowledge

## Vite Proxy Configuration

The Vite dev server proxies `/api/*` to the Express backend. The target is **environment-aware**:

```ts
target: process.env.VITE_API_PROXY_TARGET || 'http://localhost:3000'
```

- **Local dev:** defaults to `http://localhost:3000` (no env var needed)
- **Docker dev:** set `VITE_API_PROXY_TARGET=http://server:3000` in docker-compose.yml

**Why:** In Docker, `localhost` inside a container refers to the container itself, not the host. The client container must reach the server via Docker's internal DNS (`server:3000`). Without this, you get `ECONNREFUSED` from the Vite proxy.

## When Adding New Frontend Routes

Route order matters in Express. Static paths (`/completed`, `/mark-all`) must be defined **before** dynamic params (`/:id`) in the router, otherwise Express matches the static path as an `:id` parameter (e.g., `DELETE /completed` matches `DELETE /:id` with `id="completed"`).

## Route Ordering (Server)

In `server/src/routes/todos.ts`:
1. `GET /` — list todos
2. `POST /` — create todo
3. `PATCH /mark-all` — must be before `/:id`
4. `DELETE /completed` — must be before `/:id`
5. `PATCH /:id` — update by id
6. `DELETE /:id` — delete by id
