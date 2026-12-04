# Loanora

Loanora is a React loan information and application-flow demo with an Express/MySQL backend for customer registration, login, and profile retrieval.

## Features

- Browse personal, car, education, and two-wheeler loan information.
- View loan details and enter application details.
- Estimate repayments with the EMI calculator.
- Register and log in as a customer.
- View profile details retrieved from the backend.
- Keep the customer signed in across page reloads; use **Logout** to clear the saved session.

Loan application forms currently continue to the EMI calculator; application records are not persisted by the backend.

## Technology

- React, React Router, Redux Toolkit, and Create React App
- Node.js, Express, JWT, and MySQL

## Repository layout

```text
loan-website/
├── loanora-backend/       # Express API
├── public/                # Static frontend assets
├── src/                   # React application
├── package.json           # Frontend dependencies and scripts
└── README.md
```

## Requirements

- Node.js 18 or later and npm
- MySQL

## Setup

### 1. Create the database

Create a MySQL database and a `users` table. The backend expects these columns:

```sql
CREATE DATABASE loanora;
USE loanora;

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL UNIQUE,
  gender VARCHAR(20) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(32) NOT NULL,
  status VARCHAR(32) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Configure and run the backend

Create `loanora-backend/.env` (do not commit it) with your local settings:

```dotenv
DB_HOST=localhost
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=loanora
PORT=5000
JWT_SECRET=replace_with_a_long_random_secret
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

`PORT` is the Express server port (the legacy `DB_PORT` variable is still accepted as a fallback). The frontend defaults to `http://localhost:5000/api`; set `REACT_APP_API_URL` in the frontend environment to the deployed backend API base URL when serving it to other machines or domains. For example, use `REACT_APP_API_URL=https://api.example.com/api`. Set `CORS_ORIGINS` to a comma-separated list of the exact frontend origins allowed to call the backend. MySQL uses its default port unless `connectToDB.js` is configured otherwise.

In a terminal:

```bash
cd loanora-backend
npm install
npm run dev
```

The API will be available at `http://localhost:5000`.

### 3. Install and run the frontend

In a second terminal, from the repository root:

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Register a customer and return an authentication token |
| `POST` | `/api/auth/login` | Authenticate a customer |
| `GET` | `/api/users/profile` | Retrieve the signed-in customer's profile; requires `Authorization: Bearer <token>` |
| `GET` | `/dbconnection` | Check the backend's database connection |

## Frontend routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/login` | Login and registration |
| `/loan-menu` | Loan categories |
| `/loan-details/:loanType` | Loan details and application form |
| `/emi-calculator` | EMI calculator |
| `/profile` | Customer profile |
| `/identity` | Identity details |

## Scripts

Run these commands from the repository root:

```bash
npm start                 # Start the frontend development server
npm test -- --watchAll=false
npm run build             # Create a production build in build/
```

The backend has separate `npm start` and `npm run dev` scripts; run them from `loanora-backend/`.

## Deployment and security notes

- Each browser stores its own signed-in session and must log in separately; browser storage is not shared between browsers. Set `REACT_APP_API_URL` and `CORS_ORIGINS` for the deployed frontend/backend origins.
- Browser-delivered JavaScript is public and can be inspected. Never place database credentials, JWT secrets, or other private keys in the frontend.
- Keep backend secrets in the backend environment, and configure production CORS, HTTPS, and database access appropriately.
- This project is a demo and is not ready for real financial processing without further security, privacy, and regulatory work.
