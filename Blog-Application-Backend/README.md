# Blog application backend

Spring Boot REST API for creating, listing, editing, and deleting blog posts.

## Run locally

Java 17 or newer is required. The default `local` profile uses a file-backed H2 database in `data/`, so the API runs without a MySQL installation or credentials.

From this directory, in PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

The API listens on `http://localhost:8082`. Posts persist in the local `data/` directory. The port can be changed with `PORT` or `SERVER_PORT`.

To use a local MySQL database instead, create `BlogApplicationdb` and run:

```powershell
$env:SPRING_PROFILES_ACTIVE = "mysql"
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "your-local-password"
.\mvnw.cmd spring-boot:run
```

MySQL connection values can also be supplied with `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`.

## API

All endpoints use `/api/posts`.

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/posts` | List posts as a JSON array |
| `GET` | `/api/posts/{id}` | Get one post |
| `POST` | `/api/posts` | Create a post |
| `PUT` | `/api/posts/{id}` | Replace a post's title, content, and author |
| `DELETE` | `/api/posts/{id}` | Delete a post |

Create and update requests use JSON with required `title`, `content`, and `author` fields. Posts include `id`, `createdAt`, and `updatedAt` in responses. Invalid input returns HTTP 400; unknown post IDs return HTTP 404.

The default CORS origin is `http://localhost:5173`; configure additional comma-separated origins with `CORS_ALLOWED_ORIGINS`.

## Tests

```powershell
.\mvnw.cmd test
```

Tests use an in-memory H2 database and do not require MySQL.

## Deploy for free with Render and Neon

The repository includes a Render Blueprint at the root. Connect this repository to Render and deploy the Blueprint; it explicitly selects Render's **Free** web-service plan and asks for the database and CORS settings. Do not select a paid plan or add billing details.

Create a **Free** PostgreSQL project on Neon (its Free plan does not require a credit card), then set the Render service variables from Neon's connection details:

- `DB_URL`: JDBC URL, for example `jdbc:postgresql://<host>/<database>?sslmode=require`
- `DB_USERNAME`: PostgreSQL username
- `DB_PASSWORD`: PostgreSQL password
- `CORS_ALLOWED_ORIGINS`: the exact deployed Vercel frontend origin, such as `https://your-app.vercel.app`

Render's Free web service sleeps when idle and has an ephemeral filesystem; using Neon keeps posts in the database across service restarts. Free plans have usage limits and may pause service when limits are reached. Do not upgrade or enable paid usage.

After deployment, set `VITE_API_URL` in the Vercel project to `https://<render-domain>/api/posts` and redeploy the frontend. The API variable must point directly to the backend; the frontend's local Vite proxy is only for development.
