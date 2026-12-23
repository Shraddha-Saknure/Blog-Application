# Blog application

React frontend and Spring Boot/MySQL backend for basic blog post management.

## Start the backend

Create the `BlogApplicationdb` database in MySQL. Then open PowerShell in `Blog-Application-Backend` and run:

```powershell
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "your-local-password"
.\mvnw.cmd spring-boot:run
```

The API listens on `http://localhost:8082`. The connection defaults can be overridden with `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`.

## Start the frontend

From the repository root:

```powershell
npm run dev
```

The Vite development server runs on `http://localhost:5173` and proxies `/api` requests to the backend.

## Build and test

```powershell
npm run build
```

Backend tests can be run from `Blog-Application-Backend`:

```powershell
.\mvnw.cmd test
```

## Deploy

The frontend is configured for Vercel. The Spring Boot backend can be deployed separately to Railway using the Dockerfile in `Blog-Application-Backend`; setup steps and required database variables are in that folder's README.

After the backend is public, set `VITE_API_URL` in the Vercel project to `https://<backend-domain>/api/posts` and redeploy. Set the backend's `CORS_ALLOWED_ORIGINS` to the exact Vercel frontend origin. Do not use the frontend's relative `/api/posts` URL in production: Vite's `/api` proxy only works locally, and Vercel's SPA rewrite sends unmatched paths to `index.html`.
