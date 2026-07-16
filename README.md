
# Taskly - Project & Task Management

A full-stack MERN application for managing projects and tasks.

## Features

- ✅ User authentication (login/register)
- ✅ JWT-based authorization
- ✅ Role-based access control (user/admin)
- ✅ Project management (CRUD)
- ✅ Task management with Kanban board
- ✅ Dark/light mode
- ✅ Interactive charts (Chart.js)
- ✅ File upload for avatars and task attachments
- ✅ Search and filtering
- ✅ Pagination
- ✅ Toast notifications
- ✅ Loading skeletons
- ✅ Mobile responsive design

## Tech Stack

### Frontend
- React 18
- React Router
- Vite
- Axios
- React Toastify
- React Chart.js 2
- React Loading Skeleton

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Multer for file uploads
- Express Validator

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)

### Installation

1. Clone the repository
2. Install dependencies for both frontend and backend:

```bash
cd backend
npm install
cd ../frontend
npm install
```

3. Set up environment variables:

In the `backend` directory, copy `.env.example` to `.env` and update the values:
```bash
cd backend
cp .env.example .env
```

4. Start the application:

Backend (runs on port 5000):
```bash
cd backend
npm run dev
```

Frontend (runs on port 3000):
```bash
cd frontend
npm run dev
```

Visit `http://localhost:3000` to access the application!

## Project Structure

```
taskly/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── main.jsx
│   └── package.json
├── README.md
└── .gitignore
```

## License

MIT
