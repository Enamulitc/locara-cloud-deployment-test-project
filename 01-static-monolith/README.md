# 01 · Static monolith

One container: nginx serving plain HTML/CSS/JS. The simplest thing to deploy.

| | |
|---|---|
| Port | `8080` (nginx runs as a non-root user) |
| Health | `GET /healthz` returns `ok` |
| Which copy answered | `GET /info` returns `{"instance": "<pod name>", ...}` |
| Size | Nano is enough |

## Try it locally

```bash
docker build -t static-monolith 01-static-monolith
docker run --rm -p 8080:8080 static-monolith
# open http://localhost:8080
```

## Deploy on Locara

In the project's **Pipelines → Connect repository**:

| Field | Value |
|---|---|
| Service | `web` |
| Deploy each build to | `dev` |
| Git repository | your repo's HTTPS URL |
| Branch | `main` |
| Dockerfile | `01-static-monolith/Dockerfile` |
| Build folder | `01-static-monolith` |

Then in **Services**, open `web` in dev → Settings: port `8080`, size Nano,
tick *Public HTTPS address*. Press **Build now** (or push).

## What to check

1. Build log shows the clone, `COPY site/`, and `Pushed image`; image is
   `<project>/web:1`.
2. The public address shows the page; *Served by* shows a pod name.
3. Set copies to 2, refresh a few times: *Served by* alternates.
4. Change `v1` to `v2` in `site/index.html`, push: build #2 deploys by itself.
5. Promote `web` from dev to prod in Services; prod gets the same image tag.
6. Roll back to revision 1 in the service's Revisions tab: `v1` is back.
