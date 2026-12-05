# Ledger — Employee Management System

A full-stack Employee Management System built with the MERN stack (MongoDB, Express, React, Node.js). Built as a portfolio project.

## Features

- **Authentication** — JWT-based login/register for admins
- **Dashboard** — live stats (headcount, active staff, payroll total), department breakdown chart, gender split, and a 6-month hiring trend line chart
- **Employee management** — full CRUD, search by name/email/role, filter by department & status, pagination, profile view
- **Department management** — create/edit/delete departments with color tags, employee count per department, guarded against deleting a department that's in use
- **Modern UI** — custom design system (not a default template): dark "ledger" sidebar, Fraunces + Inter typography, hairline borders instead of heavy card shadows, fully responsive

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | React (Vite), Tailwind CSS, React Router, Recharts, Axios, react-hot-toast, lucide-react |
| Backend | Node.js, Express, MongoDB, Mongoose, JWT, bcrypt |

## Project structure

```
ems/
├── backend/          Express API + MongoDB models
└── frontend/         React app (Vite + Tailwind)
```

## Setup instructions

### 1. Prerequisites
- Node.js (v18+) installed
- MongoDB running locally, OR a free MongoDB Atlas cluster (https://www.mongodb.com/cloud/atlas)

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and set your `MONGO_URI` and a random `JWT_SECRET`.

Seed demo data (5 departments, 28 employees, and an admin login):

```bash
npm run seed
```

Start the API server:

```bash
npm run dev
```

The API runs on `http://localhost:5000`.

### 3. Frontend setup

Open a **new terminal**:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The app runs on `http://localhost:5173`.

### 4. Log in

```
Email:    admin@ems.com
Password: admin123
```

(These come from the seed script — or use "Create one" to register your own account.)

## API overview

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/employees` | List employees (search, filter, paginate) |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |
| GET | `/api/employees/stats/summary` | Dashboard statistics |
| GET | `/api/departments` | List departments |
| POST/PUT/DELETE | `/api/departments/:id` | Manage departments |

All routes except register/login require a `Bearer` token in the `Authorization` header.

## Deploying (for your CV link)

- **Backend**: Render, Railway, or Cyclic (free tiers work fine) — set the same env vars as `.env`
- **Database**: MongoDB Atlas free tier
- **Frontend**: Vercel or Netlify — set `VITE_API_URL` to your deployed backend URL

## Ideas to extend it further

- Attendance / leave request workflow
- Role-based permissions (manager vs admin)
- CSV export of employee records
- Employee self-service portal
- Email notifications on status change

---

Built as a learning/portfolio project.
