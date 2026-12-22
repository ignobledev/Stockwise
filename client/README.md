# StockWise client

React (Vite) frontend for the StockWise inventory app.

```bash
npm install
npm run dev      # http://localhost:5173
```

Requests to `/api` are proxied to `http://localhost:5000` (see `vite.config.js`).
To use a different API address, create `.env` with `VITE_API_URL=https://your-api.example.com/api`.

## API this client expects

| Method | Route | Response / body |
|---|---|---|
| POST | `/auth/login`, `/auth/register` | `{ token, user: { name, email, role } }` |
| GET, POST | `/products` | list of products (with `supplier` populated) / create |
| PUT, DELETE | `/products/:id` | update / delete |
| GET, POST | `/suppliers` | list / create |
| PUT, DELETE | `/suppliers/:id` | update / delete |
| POST | `/stock/in`, `/stock/out` | body `{ product, quantity, note }` |
| GET | `/stock/history` | movements with `product` populated, newest first |
| GET | `/dashboard` | `{ totalProducts, totalStockValue, lowStockCount, lowStock[], recentMovements[] }` |

Errors should return `{ message }` so the client can display it.
