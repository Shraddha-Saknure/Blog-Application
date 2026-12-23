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

## Deploy to Railway

Create a Railway service from this repository and set its root directory to `/Blog-Application-Backend`. Railway will build the included `Dockerfile`, which activates the `mysql` profile. Add a MySQL service, then configure these variables on the backend service using the connection values shown by the MySQL service:

- `DB_URL`: `jdbc:mysql://<host>:<port>/<database>?useSSL=false&serverTimezone=UTC`
- `DB_USERNAME`: MySQL username
- `DB_PASSWORD`: MySQL password
- `CORS_ALLOWED_ORIGINS`: the deployed Vercel frontend origin, such as `https://your-app.vercel.app`

Railway supplies `PORT` for the HTTP listener. Once the service is deployed, copy its public domain and configure the frontend's Vercel `VITE_API_URL` as `https://<railway-domain>/api/posts`, then redeploy the frontend. The Vercel API variable must point directly to the backend; the frontend's local Vite proxy is only for development.
