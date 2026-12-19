# Expense Tracker

A full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) web application designed to help users record daily income and expenses, organize financial transactions, and monitor personal cash flow in one clean interface. Built with a RESTful Express backend on port `5000` and a React frontend, this project demonstrates end-to-end CRUD operations, schema modeling, and environment-driven configuration.

---

## Project Overview

Managing everyday finances often gets scattered across notes, spreadsheets, and receipts. **Expense Tracker** provides a structured, responsive workspace to log incoming and outgoing transactions, review balances at a glance, and maintain a clear history of personal financial activity.

This repository is structured to be practical for everyday use as well as clear enough to walk through during B.Tech project reviews and software engineering interviews.

---

## Features

- **Income & Expense Logging:** Add transactions with amounts, categories, dates, and optional notes.
- **Transaction Management:** View, update, and delete recorded entries through a REST API.
- **Balance & Summary View:** Monitor total income, total expenses, and net balance based on stored transactions.
- **RESTful Backend Architecture:** Modular Express routes, controllers, and Mongoose models.
- **Environment-Based Configuration:** Uses `.env` variables for database connections and server ports without hardcoding secrets.

---

## Technology Stack

| Layer | Technology | Role in Project |
| :--- | :--- | :--- |
| **Frontend** | React.js | Component-based UI, state management, and API integration |
| **Backend** | Node.js | JavaScript runtime for the server application |
| **Web Framework** | Express.js | Routing, middleware, and REST API endpoints |
| **Database** | MongoDB (with Mongoose) | Document storage and schema validation for transactions |
| **Tooling** | npm, Git | Dependency management and version control |

---

## Project Folder Structure

text
expense-tracker/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── transactionController.js
│   ├── models/
│   │   └── Transaction.js
│   ├── routes/
│   │   └── transactionRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── screenshots/
│   ├── dashboard.png
│   ├── add-transaction.png
│   └── transaction-list.png
└── README.md

---

## Screenshots

Place UI captures inside the `screenshots/` directory and update the filenames below if yours differ.

| Dashboard / Summary | Add Transaction | Transaction History |
| :---: | :---: | :---: |
| ![Dashboard](./screenshots/dashboard.png) | ![Add Transaction](./screenshots/add-transaction.png) | ![Transaction History](./screenshots/transaction-list.png) |

---

## Installation and Setup Instructions

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **MongoDB** (local MongoDB service or a MongoDB Atlas cluster)
- **Git**

### Clone the Repository

bash
git clone [https://github.com/](https://github.com/)<your-username>/expense-tracker.git
cd expense-tracker


---

## Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install backend dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file from the example configuration (see [MongoDB Configuration & Environment Variables](#mongodb-configuration--environment-variables)).

4. Start the backend server (runs on port `5000`):

   ```bash
   npm start
   ```

---

## Frontend Setup

1. Open a new terminal and navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install frontend dependencies:

   ```bash
   npm install
   ```

3. Start the React development server:

   ```bash
   npm start
   ```

---

## MongoDB Configuration & Environment Variables

The backend reads runtime settings from a `.env` file inside `backend/`. Never commit real credentials or connection strings with passwords to version control.

### Example `.env` File (`backend/.env.example`)

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/<database-name>?retryWrites=true&w=majority
```

To configure locally:

```bash
cp backend/.env.example backend/.env
```

Then replace `<username>`, `<password>`, `<cluster-host>`, and `<database-name>` with your own MongoDB values.

---

## API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/transactions` | Fetch all stored income and expense transactions |
| `POST` | `/api/transactions` | Create a new transaction record |
| `PUT` | `/api/transactions/:id` | Update an existing transaction by ID |
| `DELETE` | `/api/transactions/:id` | Delete a transaction by ID |

> Adjust the route prefix above if your Express router mounts endpoints under a different path.

---

## How to Run the Project Locally

1. Ensure MongoDB is reachable and `backend/.env` is configured with `PORT=5000` and `MONGO_URI`.
2. Start the backend API:

   ```bash
   cd backend
   npm install
   npm start
   ```

3. In a second terminal, start the React client:

   ```bash
   cd frontend
   npm install
   npm start
   ```

4. Open the frontend URL printed in your terminal (typically `http://localhost:3000`), which communicates with the API at `http://localhost:5000`.


### Screenshots of Results
<img width="1920" height="1080" alt="Screenshot 2026-12-18 214237" src="https://github.com/user-attachments/assets/35ff3937-d407-4490-8deb-82534c336199" />
<img width="1920" height="1080" alt="Screenshot 2026-12-18 214447" src="https://github.com/user-attachments/assets/11f1fdb8-96d6-4f83-849b-0ab9e5e2bc45" />


## Future Enhancements

- User registration, login, and JWT-based session protection
- Category-wise charts and monthly spending breakdowns
- Date-range, type, and keyword filtering with CSV export
- Recurring transactions and monthly budget thresholds
- Automated unit and integration tests for API routes and UI components


