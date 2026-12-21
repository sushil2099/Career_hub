# CareerHub Production + GitLab Runbook

This runbook explains how to take the current CareerHub application to a production-style enterprise GitLab setup.

## 1. What has been prepared

The repository now includes:

- standalone Next.js output in `next.config.ts`
- Docker image build support through `Dockerfile`
- `.gitlab-ci.yml` for validation and image packaging
- production-safe error pages
- reusable AI handoff package for other users

## 2. Hosting model

Use GitLab for:

- source control
- merge requests
- CI validation
- container registry

Use an approved runtime host for the actual app:

- Linux VM
- internal Docker host
- Kubernetes platform

Do not use GitLab Pages. This app is not a static site.

## 3. Before pushing to enterprise GitLab

1. Review `data/` and remove or replace personal/private data if needed.
2. Review `docs/` and remove private resume/photo assets if company policy requires that.
3. Decide whether the GitLab repo will store:
   - real personal content
   - only the reusable template version

## 4. Recommended GitLab repository setup

1. Create a private GitLab project.
2. Enable GitLab Container Registry.
3. Push this repository.
4. Add CI/CD variables if needed:
   - `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY`
   - `DEPLOYMENT_VERSION`

## 5. What the pipeline does

The included `.gitlab-ci.yml` performs:

1. `npm ci`
2. `npm run typecheck`
3. `npm run lint`
4. `npm run build`
5. Docker image build and push on the default branch

## 6. Build and runtime expectations

At runtime the application needs:

- Node/container execution
- writable persistent `data/` directory
- access to `docs/` if the profile photo and resume assets are packaged with the app

## 7. Docker deployment example

Example image tags produced by GitLab:

- `$CI_REGISTRY_IMAGE:$CI_COMMIT_SHA`
- `$CI_REGISTRY_IMAGE:latest`

Example deployment command on a Linux Docker host:

```bash
docker run -d \
  --name careerhub \
  -p 3000:3000 \
  -e NODE_ENV=production \
  -e PORT=3000 \
  -e HOSTNAME=0.0.0.0 \
  -e DEPLOYMENT_VERSION=release-001 \
  -e NEXT_SERVER_ACTIONS_ENCRYPTION_KEY=your-base64-key \
  -v careerhub-data:/app/data \
  registry.example.com/group/project:latest
```

## 8. Reverse proxy recommendation

Per Next.js self-hosting guidance, place a reverse proxy such as nginx in front of the app for:

- TLS termination
- request filtering
- rate limiting
- buffering and size controls
- stable internal routing

## 9. Enterprise rollout checklist

1. `npm run typecheck`
2. `npm run lint`
3. `npm run build`
4. Confirm `/dashboard` renders correctly
5. Confirm `/settings` can update content
6. Confirm data writes persist across container restarts
7. Confirm image/photo path is available in production
8. Confirm GitLab registry push works
9. Confirm reverse proxy routing works

## 10. Content editing rules in production

Content editors should use `Settings`.

Important rules:

- contact items use `Label: Value`
- resume sections stay separated by `---`
- certification lines are one item per line
- awards lines are one item per line
- do not delete core section headings unless render logic is intentionally changed

## 11. Multi-instance note

If you later run more than one app instance, use:

- a shared `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY`
- a deployment identifier via `DEPLOYMENT_VERSION`
- shared cache/storage planning if you introduce distributed caching later

## 12. Recommended next improvements

1. move runtime data to PostgreSQL/Prisma
2. add authentication stronger than the current Settings password
3. move photo/doc assets to a managed private storage path
4. add backup/restore tooling for `data/`
5. add staging and production GitLab environments
