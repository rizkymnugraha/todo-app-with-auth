# Vite Dev Server Proxy Configuration

## How It Works

The Vite dev server proxies `/api/*` requests to the Express backend. This avoids CORS issues during development because the browser sees all requests going to the same origin (`localhost:5173`).

## Environment Variable

The proxy target is configurable via `VITE_API_PROXY_TARGET`:

```ts
// client/vite.config.ts
proxy: {
  '/api': {
    target: process.env.VITE_API_PROXY_TARGET || 'http://localhost:3000',
    changeOrigin: true,
  },
},
```

| Environment | `VITE_API_PROXY_TARGET` | Why |
|-------------|------------------------|-----|
| Local dev | Not set (defaults to `http://localhost:3000`) | Server runs on localhost |
| Docker dev | `http://server:3000` | Docker internal DNS — `localhost` inside container ≠ host `localhost` |

## The Docker Problem

Inside a Docker container, `localhost` refers to the **container itself**, not your host machine. So when the client container tries to proxy to `http://localhost:3000`, it connects to its own port 3000, which has nothing listening → `ECONNREFUSED`.

Docker Compose sets up an internal network where services are reachable by their service name. The client must proxy to `http://server:3000` (where `server` is the Docker Compose service name).

## Docker Compose Setup

```yaml
services:
  client:
    environment:
      VITE_API_URL: /api
      VITE_API_PROXY_TARGET: http://server:3000
```

## Troubleshooting

**Symptom:** `[vite] http proxy error: /api/auth/register` → `AggregateError [ECONNREFUSED]`

**Fix:** In Docker, ensure `VITE_API_PROXY_TARGET=http://server:3000` is set on the client service. Rebuild with `docker compose up --build`.
