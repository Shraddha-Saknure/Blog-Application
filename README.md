# Blog application

React frontend and Spring Boot backend for basic blog post management.

## Start the backend

Open PowerShell in `Blog-Application-Backend` and run:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend runs at `http://localhost:8082` and uses a persistent local H2 database by default; no database setup is required.

## Start the frontend

From the repository root:

```powershell
npm run dev
```

The Vite development server runs on `http://localhost:5173` and proxies `/api` requests to the backend.

To use MySQL locally instead, create `BlogApplicationdb`, set `SPRING_PROFILES_ACTIVE=mysql`, `DB_USERNAME`, and `DB_PASSWORD`, then start the backend.

## Build and test

```powershell
npm run build
```

Backend tests can be run from `Blog-Application-Backend`:

```powershell
.\mvnw.cmd test
```

## Deploy

The frontend is configured for Vercel. The Spring Boot backend can be deployed on Render's Free web-service plan with a Free Neon PostgreSQL database. The repository includes a Render Blueprint; setup steps and required database variables are in `Blog-Application-Backend/README.md`.

After the backend is public, set `VITE_API_URL` in the Vercel project to `https://<render-domain>/api/posts` and redeploy. Set the backend's `CORS_ALLOWED_ORIGINS` to the exact Vercel frontend origin. Do not use the frontend's relative `/api/posts` URL in production: Vite's `/api` proxy only works locally, and Vercel's SPA rewrite sends unmatched paths to `index.html`.
