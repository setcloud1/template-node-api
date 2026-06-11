# template-node-api

A minimal Node 20 JSON API — zero dependencies, just `node:http`.

- `GET /` returns a hello JSON payload
- `GET /health` returns `{ "status": "ok" }` (used as the deploy health check)
- Listens on `PORT` (defaults to `3000`)

## Deploy on SetCloud

This is an official SetCloud template. Built for SetCloud Deployments: connect
or reference this repo and the platform builds and runs it from the Dockerfile.

## Run locally

```bash
node server.js
# or
docker build -t template-node-api . && docker run -p 3000:3000 template-node-api
```
