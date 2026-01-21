# TaskManager 📝

A full‑stack task management application built with **MongoDB, Express.js, React, and Node.js (MERN)**. The app supports secure user authentication, personal task ownership, task analytics, and profile management.

This project was built to demonstrate **real‑world full‑stack engineering practices**, including JWT authentication, RESTful API design, protected routes, state management, and clean separation between backend and frontend.

---

## 🚀 Features

### 🔐 Authentication & Security

- User registration and login
- Password hashing with **bcrypt**
- Stateless authentication using **JSON Web Tokens (JWT)**
- Protected API routes via auth middleware
- Update profile (name & email)
- Change password with validation

### ✅ Task Management

- Create, read, update, and delete tasks (CRUD)
- Tasks are **user‑owned** and fully isolated per account
- Mark tasks as completed
- Priority levels: Low / Medium / High
- Optional due dates
- Tasks sorted by completion status

### 📊 Dashboard & UI

- Task statistics (total, completed, pending, completion rate)
- Recent activity feed
- Responsive modern UI using React
- Persistent login using localStorage

---

## 🧱 Tech Stack

### Backend

- **Node.js** – runtime
- **Express.js** – REST API framework
- **MongoDB + Mongoose** – database & ODM
- **bcrypt** – password hashing
- **jsonwebtoken (JWT)** – authentication
- **validator** – input validation

### Frontend

- **React** – UI framework
- **React Router** – client‑side routing
- **Axios** – HTTP client
- **Tailwind CSS** – styling
- **Lucide Icons** – UI icons

---

## 📂 Project Structure

```
backend/
 ├── controllers/
 │   ├── userController.js
 │   └── taskController.js
 ├── models/
 │   ├── userModel.js
 │   └── taskModel.js
 ├── middleware/
 │   └── authMiddleware.js
 ├── routes/
 │   ├── userRoutes.js
 │   └── taskRoutes.js
 └── server.js

frontend/
 ├── components/
 │   ├── Layout.jsx
 │   ├── Login.jsx
 │   ├── Profile.jsx
 │   └── Sidebar.jsx
 ├── pages/
 │   └── Dashboard.jsx
 ├── App.jsx
 └── main.jsx
```

---

## 🔧 Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/taskmanager.git
cd taskmanager
```

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=4000
```

Run the backend:

```bash
npm run dev
```

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App runs at:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`

---

## 🔑 API Overview

### Auth Routes

| Method | Route              | Description       |
| ------ | ------------------ | ----------------- |
| POST   | /api/user/register | Register user     |
| POST   | /api/user/login    | Login user        |
| GET    | /api/user/me       | Get current user  |
| PUT    | /api/user/profile  | Update name/email |
| PUT    | /api/user/password | Change password   |

### Task Routes (Protected)

| Method | Route          | Description    |
| ------ | -------------- | -------------- |
| POST   | /api/tasks     | Create task    |
| GET    | /api/tasks     | Get all tasks  |
| GET    | /api/tasks/:id | Get task by ID |
| PUT    | /api/tasks/:id | Update task    |
| DELETE | /api/tasks/:id | Delete task    |

---

## 🧠 Design Decisions

- **JWT Authentication**: Stateless, scalable, and industry‑standard
- **User‑scoped queries**: Every task query includes `owner: req.user.id`
- **Mongoose validation**: Ensures schema‑level data integrity
- **Separation of concerns**: Controllers, models, routes split cleanly
- **Optimistic UI refresh**: Tasks reload after mutations

---

## 📌 Future Improvements

- Forgot‑password email flow
- Refresh token rotation
- Task filtering & search
- Pagination for large task lists
- Unit & integration tests
- Docker support

## 👤 Author

Built by **Hamza Awad** as a portfolio‑ready full‑stack project demonstrating secure authentication, REST APIs, and modern React UI patterns.
