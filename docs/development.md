# Local Development Guide

## Environment Setup

### 1. Prerequisites
Ensure the following tools are installed on your workstation:
- **Python**: Version 3.14+
- **uv**: Fast Python package installer (`pip install uv` or `winget install astral-sh.uv`)
- **Node.js**: Version 22+
- **pnpm**: Node package manager (`npm install -g pnpm`)
- **Docker & Docker Compose**: For local backing services

---

## Service Infrastructure

Start local database and cache services using Docker Compose:

```bash
cd development/docker
docker compose up -d
```

This starts:
- **PostgreSQL 17**: `localhost:5432` (Database: `asp`, User: `asp`, Password: `password`)
- **Redis Stack**: `localhost:6379` (Web UI on `localhost:8001`)
- **RustFS S3**: `localhost:9000` (Console UI on `localhost:9001`)

---

## Backend Setup (`backend/`)

1. Install Python dependencies:
   ```bash
   cd backend
   uv sync
   ```

2. Run database migrations:
   ```bash
   .venv/Scripts/python.exe manage.py migrate
   ```

3. Create a superuser account:
   ```bash
   .venv/Scripts/python.exe manage.py createsuperuser
   ```

4. Start the ASGI development server:
   ```bash
   .venv/Scripts/python.exe manage.py runserver 0.0.0.0:8000
   ```

---

## Frontend Setup (`frontend/`)

1. Install Node.js dependencies:
   ```bash
   cd frontend
   pnpm install
   ```

2. Start Vite development server:
   ```bash
   pnpm dev
   ```

Open `http://localhost:5173` in your browser.

---

## Running Backend Tests

Run unit tests for backend apps:

```bash
cd backend
.venv/Scripts/python.exe manage.py test apps.common apps.agent_api apps.audit apps.inbox apps.settings apps.webhook
```
