# hommywell-backend

API for Hommywell (storefront, dashboard, payments).

## Client prep — keep categories, fresh admin + seller

Removes **products, orders, carts, all customers, and all old accounts**. Keeps **categories** and **storefront settings**. Creates one admin and one seller named **Hommywell**.

```bash
export SEED_PASSWORD="your-secure-password"
# optional: SEED_ADMIN_EMAIL, SEED_SELLER_EMAIL
npm run seed:clean
```

Use this before client handoff when categories are already configured.

## Full client bootstrap (wipe entire database)

Creates **only** a platform admin and one seller named **Hommywell**. Deletes all users, categories, products, and orders.

```bash
export SEED_PASSWORD="your-secure-password"
npm run seed:client
```

| Role | Dashboard login | Default email |
|------|-----------------|---------------|
| Platform admin | Choose **Platform admin** | `admin@hommywell.com` |
| Seller (Hommywell) | Choose **Seller** | `seller@hommywell.com` |

## Other seed commands

| Command | Purpose |
|---------|---------|
| `npm run seed:clean` | Delete products/orders/customers; keep categories; new admin + seller |
| `npm run seed:client` | Full wipe → admin + Hommywell seller only |
| `npm run seed` | **Dev only** — Hommywell electronics catalog, test customer, orders |
| `npm run seed:destroy` | Wipe all data, no re-seed |

## Run locally

```bash
cp .env.example .env
npm install
npm run dev
```

Storefront calls this service directly on port **4600** (`NEXT_PUBLIC_API_URL=http://localhost:4600/api/v1`). An optional API gateway on 4601 is not required for local Hommywell development.
"# hommywell-backend" 
