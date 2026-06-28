# GitHub Push Pipeline

The repository runs `Push checks` on every push to `main`, every pull request targeting `main`, and manual workflow dispatch.

## What it checks

- Installs dependencies with pnpm and the committed lockfile.
- Runs ESLint.
- Runs TypeScript typechecking.
- Builds the production Vite bundle.
- Uploads `dist` as a short-lived artifact for inspection.

## Optimisations

- Uses pnpm with GitHub Actions dependency caching.
- Cancels older runs on the same branch when a newer push arrives.
- Keeps the workflow read-only with minimal permissions.
- Uses one focused job to avoid duplicate installs for this small app.
- Keeps artifacts for 7 days only, reducing storage noise.
