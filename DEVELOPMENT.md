# Local Development

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- PostgreSQL, when database features are implemented

## Setup

```powershell
Set-Location C:\Users\DELL\Documents\Projects\cosmas-tech
npm.cmd install
npm.cmd run dev
```

## Validation

```powershell
npm.cmd run lint
npm.cmd run build
```

## Safety rules

- Do not commit `.env` or `.env.local` files.
- Do not expose secrets through `NEXT_PUBLIC_*` variables.
- Do not deploy or modify the VPS during local development.
- Do not commit generated build output or `node_modules`.
