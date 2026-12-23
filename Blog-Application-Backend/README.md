# Blog application backend

Spring Boot REST API for creating, listing, editing, and deleting blog posts.

## Requirements

- Java 17 or newer
- MySQL 8

Create a MySQL database named `BlogApplicationdb` before starting the API. Set `DB_USERNAME` and `DB_PASSWORD` for your local MySQL account if the defaults do not apply.

## Run

From this directory, in PowerShell:

```powershell
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "your-local-password"
.\mvnw.cmd spring-boot:run
```

The API listens on `http://localhost:8082`. Database connection values can also be supplied with `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD`; the port can be changed with `PORT` or `SERVER_PORT`.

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

Create a Railway service from this repository and set its root directory to `/Blog-Application-Backend`. Railway will build the included `Dockerfile`. Add a Railway MySQL service, then configure these variables on the backend service using the connection values shown by the MySQL service:

- `DB_URL`: `jdbc:mysql://<host>:<port>/<database>?useSSL=false&serverTimezone=UTC`
- `DB_USERNAME`: MySQL username
- `DB_PASSWORD`: MySQL password
- `CORS_ALLOWED_ORIGINS`: the deployed Vercel frontend origin, such as `https://your-app.vercel.app`

Railway supplies `PORT` for the HTTP listener. Once the service is deployed, copy its public domain and configure the frontend's Vercel `VITE_API_URL` as `https://<railway-domain>/api/posts`, then redeploy the frontend. The Vercel API variable must point directly to the backend; the frontend's local Vite proxy is only for development.
