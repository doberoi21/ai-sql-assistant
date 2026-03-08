<<<<<<< HEAD
# AI SQL Assistant Starter Repo

A full-stack starter project for an AI-powered SQL assistant.

## What it does

- Accepts a natural language analytics question
- Reads the live PostgreSQL schema
- Uses OpenAI to generate SQL
- Validates the generated SQL and only allows safe `SELECT` queries
- Executes the query against PostgreSQL
- Returns rows, columns, explanation, and a suggested chart type
- Displays the generated SQL, results table, and chart in a Next.js dashboard

## Stack

- Frontend: Next.js 14, React 18, Recharts
- Backend: Node.js, Express
- Database: PostgreSQL 16
- AI: OpenAI Responses API
- SQL validation: node-sql-parser
- Infra: Docker Compose

## Project structure

```text
ai-sql-assistant-starter/
├── backend/
├── frontend/
├── docker-compose.yml
└── README.md
```

## Quick start

### 1. Add environment variables

Copy these files and fill them in:

- `backend/.env`
- `frontend/.env.local`

Use the examples in:

- `backend/.env.example`
- `frontend/.env.local.example`

### 2. Start the database

```bash
docker compose up postgres -d
```

### 3. Seed the database

```bash
psql postgresql://postgres:postgres@localhost:5432/ai_sql_assistant -f backend/src/db/schema.sql
```

### 4. Run the backend

```bash
cd backend
npm install
npm run dev
```

### 5. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:3000`
Backend: `http://localhost:4000`

## Example questions

- Show top 5 products by revenue
- Show monthly revenue for the last 6 months
- Which customers placed the most orders
- Show daily order count for the last 30 days
- Which categories generated the most revenue

## Notes

- This starter intentionally allows only `SELECT` queries.
- The backend re-checks the SQL before execution.
- The charting logic is heuristic-based so you have a good starting point.

## Nice upgrades

- Add auth and per-user query history
- Add Redis query caching
- Add schema embeddings / RAG for larger databases
- Add rate limiting and audit logs
- Add query cost estimation and optimization hints
=======

