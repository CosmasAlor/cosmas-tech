# COSMAS TECH

COSMAS TECH is a Next.js website and service platform for network infrastructure,
Mikhmon hosting, secure connectivity and professional network services.

## Phase 1 foundation

- Next.js App Router
- TypeScript
- Tailwind CSS
- React
- Lucide React
- Framer Motion

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Local development

```powershell
npm.cmd install
npm.cmd run dev
```

Open `http://localhost:3000`.

## Validation

```powershell
npm.cmd run lint
npm.cmd run build
```

## Environment files

Environment variables must not be committed. The repository ignores `.env*` files.
Copy `.env.example` to `.env.local` when environment variables are required.

## Production safety

No production deployment or VPS changes are included in the local development
foundation. The existing VPS and its services must not be modified until a
separate deployment phase is approved and documented.
