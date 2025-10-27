# 🛒 E-Commerce Backend

This is the backend service for the E-Commerce platform built with **Node.js**, **Express**, **PostgreSQL**, and **Prisma ORM**.  
It includes features such as authentication, product management, cart handling, checkout with **Stripe**, and Docker-based deployment.

---

## 🚀 Tech Stack
- **Node.js** (v20+)
- **Express.js**
- **PostgreSQL**
- **Prisma ORM**
- **Stripe Payments**
- **Docker & Docker Compose**
- **TypeScript**

---

## ⚙️ Project Setup

### 1 Clone the repository
```bash
git clone https://github.com/naeem-ghanchi/ecommerce.git
cd ecommerce/backend
```

### 2 Install dependencies
```bash
npm ci
```

### 3 Set up environment variables
```bash
# Application
PORT=4000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Database (PostgreSQL)
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/ecommerce?schema=public

# Stripe Keys
STRIPE_SECRET_KEY=sk_test_yourkey
STRIPE_WEBHOOK_SECRET=whsec_yourwebhooksecret

# JWT / Authentication (if applicable)
JWT_SECRET=your_jwt_secret_key

```

### 4 Database Setup
```bash
npx prisma migrate deploy
```

### 5 Development Mode
```bash 
npm run dev
```

### Docker Setup
```bash 
docker compose up --build
```


### Run migrations manually inside container

```bash 
docker compose exec backend npx prisma migrate deploy
```

### Seed inside container
```bash 
docker compose exec backend npx ts-node --compiler-options '{"module":"CommonJS"}' prisma/seed.ts
```

### Stripe Webhooks
```bash 
stripe listen --forward-to localhost:4000/api/webhook
```