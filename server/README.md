# StockWise server

Express + MongoDB (Mongoose) API for StockWise.

## Run

```bash
npm install
cp .env.example .env     # on Windows: copy .env.example .env
# edit .env: set MONGO_URI and a long random JWT_SECRET
npm run dev              # http://localhost:5000
```

MongoDB can be local (`mongodb://127.0.0.1:27017/stockwise`) or a free MongoDB Atlas cluster.
Check it works: open http://localhost:5000/api/health

## Notes

- The first registered user becomes `admin`; later users are `staff`.
- Only admins can delete products and suppliers.
- Stock changes only go through `/api/stock/in` and `/api/stock/out`, so history stays accurate and stock cannot go below zero.
- All errors return `{ "message": "..." }`.

## Routes

| Method | Route | Auth |
|---|---|---|
| POST | /api/auth/register, /api/auth/login | public |
| GET, POST | /api/products | login |
| PUT | /api/products/:id | login |
| DELETE | /api/products/:id | admin |
| GET, POST | /api/suppliers | login |
| PUT | /api/suppliers/:id | login |
| DELETE | /api/suppliers/:id | admin |
| POST | /api/stock/in, /api/stock/out | login |
| GET | /api/stock/history | login |
| GET | /api/dashboard | login |
