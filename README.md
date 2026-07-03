# PhonePe Clone Backend

A Node.js, Express, and MongoDB backend for a PhonePe-style digital wallet application. It supports user authentication, MPIN setup, wallet balance operations, money transfers, bill payments, transaction history, seed data, and Swagger API documentation.

## Features

- User registration and login with JWT authentication
- Secure password and MPIN hashing with bcrypt
- Set and verify 4-digit MPIN
- Add money to wallet
- Send money to another user by phone number
- Pay bills using wallet balance
- View transaction history
- MongoDB persistence with Mongoose models
- Dummy data seeding for development
- Swagger UI documentation

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Swagger UI Express
- dotenv
- CORS

## Project Structure

```text
PhonePe-clone/
|-- src/
|   |-- config/
|   |   `-- db.js
|   |-- controllers/
|   |   |-- authController.js
|   |   |-- transactionController.js
|   |   `-- walletController.js
|   |-- middleware/
|   |   `-- protect.js
|   |-- models/
|   |   |-- Transaction.js
|   |   `-- User.js
|   `-- routes/
|       |-- authRoutes.js
|       |-- transactionRoutes.js
|       `-- walletRoutes.js
|-- seed.js
|-- server.js
|-- swagger-output.json
|-- package.json
`-- README.md
```

## Getting Started

### Prerequisites

- Node.js installed
- MongoDB running locally or a MongoDB Atlas connection string
- npm installed

### Installation

Clone the repository and install dependencies:

```bash
npm install
```

Create a `.env` file in the root directory:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/phonepe-clone-DEV
JWT_SECRET=your_jwt_secret_key
```

Start the server:

```bash
npm start
```

For development with nodemon:

```bash
npm run dev
```

The server will run at:

```text
http://localhost:3000
```

Swagger documentation is available at:

```text
http://localhost:3000/api-docs
```

## Seed Dummy Data

To insert sample users and transactions:

```bash
npm run seed
```

On Windows PowerShell, if npm script execution is blocked, use:

```bash
npm.cmd run seed
```

The seed script clears existing users and transactions before adding fresh dummy data.

Default seeded credentials:

```text
Password: password123
MPIN: 1234
```

Sample seeded users:

```text
harini@example.com
rahul@example.com
priya@example.com
amit@example.com
```

## API Endpoints

### Health Check

```http
GET /
```

Returns a simple message confirming that the backend is running.

## Authentication

### Register User

```http
POST /api/auth/register
```

Request body:

```json
{
  "name": "Harini",
  "email": "harini@example.com",
  "phone": "9876543210",
  "password": "password123"
}
```

### Login User

```http
POST /api/auth/login
```

Request body:

```json
{
  "email": "harini@example.com",
  "password": "password123"
}
```

Response includes a JWT token. Use this token for protected routes:

```http
Authorization: Bearer <token>
```

### Set MPIN

```http
POST /api/auth/set-mpin
```

Protected route.

Request body:

```json
{
  "mpin": "1234"
}
```

### Get User Profile

```http
GET /api/auth/profile
```

Protected route.

## Wallet

### Add Money

```http
POST /api/wallet/add-money
```

Protected route.

Request body:

```json
{
  "amount": 1000,
  "mpin": "1234"
}
```

### Pay Bill

```http
POST /api/wallet/pay-bill
```

Protected route.

Request body:

```json
{
  "billerName": "Electricity Board",
  "amount": 500,
  "mpin": "1234"
}
```

## Transactions

### Send Money

```http
POST /api/transactions/send
```

Protected route.

Request body:

```json
{
  "phone": "9876543211",
  "amount": 250,
  "mpin": "1234"
}
```

### Get Transaction History

```http
GET /api/transactions/history
```

Protected route.

## Available Scripts

```bash
npm start
```

Starts the server.

```bash
npm run dev
```

Starts the server with nodemon.

```bash
npm run seed
```

Seeds the database with dummy users and transactions.

```bash
npm run swagger
```

Generates Swagger documentation if the Swagger generator file is available.

## Environment Variables

| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Server port | `3000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/phonepe-clone-DEV` |
| `JWT_SECRET` | Secret key for JWT signing | `your_jwt_secret_key` |

## Notes

- Protected routes require a valid JWT token in the `Authorization` header.
- MPIN is required for payment and transfer operations.
- Passwords and MPINs are stored as bcrypt hashes.
- Seed data is intended for development and testing only.

## Author

Harini
