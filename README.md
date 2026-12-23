# Blog application

React frontend and Spring Boot backend for basic blog post management.

## Live deployment

- Frontend: [https://shraddha-blog-application.vercel.app/](https://shraddha-blog-application.vercel.app/)
- Backend API: [https://blog-application-backend-clyv.onrender.com/api/posts](https://blog-application-backend-clyv.onrender.com/api/posts)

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

The frontend is deployed on Vercel. The Spring Boot backend is deployed on Render's Free web-service plan with a Free Neon PostgreSQL database. The repository includes a Render Blueprint; setup steps and required database variables are in `Blog-Application-Backend/README.md`.

The production API URL is configured in `Blog-Appication-Frontend/.env.production`; update it if the backend domain changes. Set the backend's `CORS_ALLOWED_ORIGINS` to the exact Vercel frontend origin. Do not use the frontend's relative `/api/posts` URL in production: Vite's `/api` proxy only works locally, and Vercel's SPA rewrite sends unmatched paths to `index.html`.
