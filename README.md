# Paymint Payment Gateway

A three-part college demonstration project: React customer store, React administrator dashboard, and Express API.

## Folder structure

```text
client/   - Customer-facing product catalog and demo checkout
admin/    - Payment, customer, product, and revenue dashboard
server/   - Express API, JWT authentication, seed data, and demo payments
```

## Features

- Admin dashboard with revenue and transaction summaries
- Payment creation and status lifecycle
- Successful, processing, failed, and refunded payment states
- Customer and product records
- Payment refunds
- JWT-protected backend APIs
- Demo login and automatic frontend session
- Responsive desktop and mobile interface

## Run locally

```powershell
npm run install:all
npm run seed
npm run dev
```

- Customer client: http://127.0.0.1:5174
- Admin dashboard: http://127.0.0.1:5173
- Server health: http://127.0.0.1:5000/api/health

## Demo login

- Email: `admin@paymint.demo`
- Password: `admin123`

## Demo gateway notice

This project is a sandbox simulation for an academic presentation. It does not collect real card numbers or transfer real money. Use a real payment provider SDK and server-side webhooks only after adding provider credentials and completing PCI-compliant checkout practices.
