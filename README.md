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
