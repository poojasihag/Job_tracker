# Job Application Tracker - AI Full-Stack Developer Assignment

A clean, responsive, modular full-stack web application designed for tracking personal job applications, built using **Angular**, **Node.js (Express & TypeScript)**, **MongoDB (Mongoose)**, and **JWT Authentication**.

---

## 🚀 Project Overview

The **Job Application Tracker** simplifies the career search process by allowing job seekers to register, log in, and manage their job applications in a single centralized dashboard. Users can record application statuses (`Applied`, `Interview`, `Selected`, `Rejected`), track company locations, direct job URLs, and key notes, as well as perform instant search and status filtering.

---

## ✨ Features

- **User Authentication**: Secure user registration and login powered by bcrypt password hashing and JWT token issuance.
- **Route & Resource Protection**: User-scoped data isolation ensuring each user only accesses their own job applications.
- **Application Dashboard**: Overview metric cards displaying live counts for total applications and status breakdowns.
- **Client-Side Search & Filter**: Real-time client-side search by company or job title, and filtering by application status.
- **Full CRUD Operations**: Create new job entries, view detailed records, edit existing entries, and delete unwanted records.
- **Modern Responsive Design**: Sleek dark-mode glassmorphism interface built with Vanilla CSS variables and responsive design principles.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Angular 19+ (Standalone Components, TypeScript)
- **Routing**: Angular Router with functional `CanActivateFn` Auth Guard
- **HTTP Client**: Angular `HttpClient` with functional `HttpInterceptorFn` for Bearer token insertion
- **Forms**: Angular Reactive Forms with client-side validation
- **Styling**: Modern Vanilla CSS (Custom Design System with CSS variables & micro-interactions)

### Backend
- **Runtime**: Node.js & Express.js (TypeScript)
- **Database**: MongoDB with Mongoose ORM
- **Authentication**: JSON Web Tokens (`jsonwebtoken`) & `bcryptjs`
- **Validation**: `Zod` schema validation
- **Architecture**: Modular Feature-based Architecture (`users`, `applications`)

---

## 📂 Project Structure

```text
job-application-tracker/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.ts               # MongoDB Mongoose connection handler
│   │   │   └── env.ts              # Environment variable loading & typing
│   │   ├── lib/
│   │   │   └── jwt.ts              # JWT signing & verification helper
│   │   ├── middleware/
│   │   │   └── auth.middleware.ts  # Express JWT authentication middleware
│   │   ├── modules/
│   │   │   ├── users/
│   │   │   │   ├── users.controller.ts
│   │   │   │   ├── users.model.ts
│   │   │   │   ├── users.repository.ts
│   │   │   │   ├── users.routes.ts
│   │   │   │   ├── users.service.ts
│   │   │   │   └── users.validation.ts
│   │   │   └── applications/
│   │   │       ├── applications.controller.ts
│   │   │       ├── applications.model.ts
│   │   │       ├── applications.repository.ts
│   │   │       ├── applications.routes.ts
│   │   │       ├── applications.service.ts
│   │   │       └── applications.validation.ts
│   │   ├── routes/
│   │   │   └── index.ts            # Centralized API route router
│   │   ├── utils/
│   │   │   └── async-handler.ts    # Async wrapper for Express error propagation
│   │   ├── app.ts                  # Express application configuration & middleware
│   │   └── server.ts               # HTTP server bootstrap & DB initialization
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── core/
│   │   │   │   ├── guards/
│   │   │   │   │   └── auth.guard.ts         # Angular Auth Guard for route protection
│   │   │   │   ├── interceptors/
│   │   │   │   │   └── auth.interceptor.ts   # HTTP Interceptor for JWT headers
│   │   │   │   └── services/
│   │   │   │       ├── auth.service.ts       # Auth state & HTTP API service
│   │   │   │       └── application.service.ts # Application CRUD service
│   │   │   ├── features/
│   │   │   │   ├── auth/
│   │   │   │   │   ├── login/
│   │   │   │   │   └── register/
│   │   │   │   └── applications/
│   │   │   │       ├── dashboard/
│   │   │   │       ├── application-form/
│   │   │   │       └── application-details/
│   │   │   ├── shared/
│   │   │   │   ├── components/navbar/
│   │   │   │   └── models/
│   │   │   ├── app.component.ts
│   │   │   ├── app.routes.ts
│   │   │   └── app.config.ts
│   │   ├── main.ts
│   │   └── styles.css               # Global Design System & responsive styles
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## ⚡ Environment Variables

Create a `.env` file inside the `backend/` folder based on `.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/job_tracker_db
JWT_SECRET=super_secret_jwt_key_12345
```

---

## 💻 Setup and Installation

### 1. Prerequisites
- **Node.js**: v18.x or higher
- **MongoDB**: Local MongoDB instance running on port 27017, or a MongoDB Atlas connection string.

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```
The Express backend server will run on `http://localhost:5000`.

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
# or
npx ng serve
```
The Angular frontend application will run on `http://localhost:4200`.

---

## 📡 API Endpoints

### Authentication Routes
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user | No |
| `POST` | `/api/auth/login` | Authenticate user & return JWT token | No |

### Application Routes
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/applications` | Retrieve all user applications | Yes (Bearer Token) |
| `GET` | `/api/applications/:id` | Retrieve single application details | Yes (Bearer Token) |
| `POST` | `/api/applications` | Create a new job application | Yes (Bearer Token) |
| `PUT` | `/api/applications/:id` | Update an existing application | Yes (Bearer Token) |
| `DELETE` | `/api/applications/:id` | Delete a job application | Yes (Bearer Token) |

---

## 🔐 Authentication Flow

1. User registers via `/register` or logs in via `/login`.
2. Backend validates incoming payloads with `Zod`, verifies password with `bcryptjs`, and returns a signed `JWT`.
3. Frontend stores the JWT in `localStorage` and updates the reactive `AuthService` state.
4. Angular `auth.interceptor.ts` intercepts outgoing HTTP requests to attach `Authorization: Bearer <token>`.
5. Backend `auth.middleware.ts` extracts the token, verifies signature, extracts `userId`, and attaches it to `req.user`.
6. Database queries in `applications.repository.ts` scope all CRUD actions to `req.user.userId`.

---

## 🤖 AI Assistance Disclosure

### AI Tools Used
- **Google Antigravity AI Assistant** (Powered by Gemini 3.6 Flash / Pro reasoning models).

### Where AI Helped
- Initial project layout and feature module scaffolding.
- Structuring strict TypeScript interfaces and Zod schemas across layers.
- Formulating custom CSS variables for responsive dark mode UI and glassmorphism.
- Suggesting modular design patterns for separation of concerns between Controller, Service, and Repository.

### What Was Implemented & Reviewed
- Verified database user scoping so users cannot read or delete another user's records.
- Fixed TypeScript type mismatches across Express request handlers and Angular main entry bootstrap.
- Configured proper RxJS pipe operators (`tap`) for session persistence in Angular.
- Evaluated and verified production build compilation for both frontend and backend packages.

---

## 🔮 Challenges Faced & Future Improvements

### Challenges
- Ensuring clean separation between `Controller`, `Service`, and `Repository` layers without introducing excessive enterprise abstractions.
- Handling Angular 19+ standalone component imports, functional interceptors, and strict TypeScript checks cleanly.

### Future Improvements
- Pagination & server-side sorting for very large application volumes.
- Status update timeline/history tracking for application stages.
- Exporting application history to CSV / PDF formats.
