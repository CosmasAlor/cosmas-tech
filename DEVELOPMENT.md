# Local Development

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- PostgreSQL configured through `DATABASE_URL` in `.env.local` for customer and admin dashboards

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
- Customer dashboards read account data. Customers and administrators can exchange public replies and formal quotes on hosting enquiries in the app; replies are account-scoped and recorded in the audit log. Accepting a quote creates a draft order for admin review only. Administrators can approve a draft to `PENDING` for follow-up or cancel it; these decisions are audit-logged.
- Customers can report cash handed over for an approved hosting order; it remains pending until an administrator confirms physical receipt. Verification marks the order paid, and rejection records a reason. No gateway is connected, and payment verification does not create subscriptions or provision hosting.
- Quote actions, cash claims, and order review do not send email or initiate automated charges or provisioning. Do not mark cash verified unless it has physically been received.
- Do not deploy or modify the VPS during local development.
- Do not commit generated build output or `node_modules`.
