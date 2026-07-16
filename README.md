
# Taskly - Project & Task Management

A full-stack MERN application for managing projects and tasks.
<img width="1886" height="900" alt="image" src="https://github.com/user-attachments/assets/3e4ce21b-4285-4816-a280-cfb224ca032a" />
<img width="1917" height="911" alt="image" src="https://github.com/user-attachments/assets/217d1b19-145e-453f-855a-83132dc9d444" />
<img width="1917" height="907" alt="image" src="https://github.com/user-attachments/assets/828a2c39-1f74-43e4-912f-3638974ed6f0" />
<img width="1916" height="911" alt="image" src="https://github.com/user-attachments/assets/136a8cf0-830c-45cf-81a7-7f53db7666f0" />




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
