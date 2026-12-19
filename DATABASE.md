# Database

COSMAS TECH uses PostgreSQL with Prisma ORM.

## Local database

Phase 3 uses a dedicated Docker container:

- Container: `cosmas-tech-postgres`
- Database: `cosmas_tech`
- Host port: `54329`
- Volume: `cosmas-tech-postgres-data`

The password is local-development-only and must be stored in `.env.local`.
Never reuse this credential outside local development.

## Environment

Copy `.env.example` to `.env.local`, then set `DATABASE_URL`.

## Commands

```powershell
npm.cmd run db:generate
npm.cmd run db:migrate
npm.cmd run db:studio
```
