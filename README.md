# SetCloud Node API template

A maintained Node 20 JSON API starter with zero runtime dependencies.

- `GET /` returns a hello JSON payload
- `GET /health` returns `{ "status": "ok" }` (used as the deploy health check)
- Listens on `PORT` (defaults to `3000`)

## Deploy on SetCloud

In the SetCloud dashboard, open **Projects**, choose **New Project**, select
**Templates**, and clone **Node API** into your GitHub account. The new project
uses this repository's Dockerfile and checks `/health` during deployment.

To import an existing clone instead, choose **Import Git** and select the
repository. Pushes deploy automatically after the SetCloud GitHub App has
access to the cloned repository.

## Run locally

```bash
node server.js
# or
docker build -t template-node-api . && docker run -p 3000:3000 template-node-api
```

Run the contract test with `npm test`. The app reads its port from `PORT`.
Project secrets are supplied as environment variables; do not commit them.

## Maintenance

SetCloud tests this starter on Node 20 and reviews dependency/runtime updates.
Generated repositories are owned by the client and do not receive updates
automatically. Compare against this repository when adopting later changes.

Licensed under the MIT License. See [LICENSE](LICENSE).
