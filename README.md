# Locara cloud deployment test project

Sample apps for testing deployments on Locara LECS, one folder per case. Each
folder builds on its own, so one repo can feed many pipelines: point each
pipeline's **Dockerfile** and **Build folder** at its folder.

| Folder | What it tests | Status |
|---|---|---|
| [`01-static-monolith`](01-static-monolith) | Static HTML site in one nginx container | ready |
| `02-…` | Next: e.g. a Node/Python monolith with a database | planned |
| `03-…` | Next: microservices (frontend + backend + worker) | planned |

## Push to Git repo

```bash
cd ~/locara-cloud-deployment-test-project
git init -b main
git add .
git commit -m "01: static monolith"
git remote add origin https://github.com/<you>/locara-cloud-deployment-test-project.git
git push -u origin main
```

For a private repo, give the Locara pipeline a token that can read it
(GitHub fine-grained token with Contents: read, or a GitLab deploy token).
