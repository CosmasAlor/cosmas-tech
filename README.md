# COSMAS TECH

COSMAS TECH is a Next.js website and service platform for network infrastructure,
Mikhmon hosting, secure connectivity and professional network services.

## Current project status

The public website, customer dashboard and admin workflows are implemented. The
current stopping point is the manual cash-payment workflow:

- Customers can submit hosting enquiries, receive a quote, accept it and report
  cash handover for an admin-approved order.
- Admins can review cash claims, confirm receipt or reject a claim with a reason.
- Confirming a claim marks the order paid. Payment gateways, email automation,
  subscriptions and service provisioning are not enabled.
- Prices are demonstrations, and Mikhmon availability is still described as
  planned.

The customer claim and admin approval flow was tested locally using simulated
QA data; the temporary records were removed. The rejection path has not yet been
browser-tested.

## Next session

1. Browser-test rejecting a cash claim and confirm the rejection reason is shown
   to the customer; check whether the customer can submit a new claim afterward.
2. Review the remaining project phases and agree on the next implementation
   scope before starting it.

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
