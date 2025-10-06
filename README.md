# To-Do List Management System

A full-stack task management system where authenticated users can add, edit, delete, and mark tasks as complete. Tasks are persisted in MongoDB and scoped per user.

## Stack
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- Vanilla HTML/CSS/JS frontend

## Setup
1. Create a `.env` file in the project root based on `.env.example`:
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/todo_mongo_express
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
```

2. Install dependencies:
```
npm install
npm install express mongoose bcryptjs jsonwebtoken dotenv cors express-validator
npm install -D nodemon
```

3. Run the server:
```
npm run dev
```
App will be available at http://localhost:4000

## API
- `POST /api/auth/register` { email, password }
- `POST /api/auth/login` { email, password }
- `GET /api/tasks` (Auth)
- `POST /api/tasks` { title, description? } (Auth)
- `PUT /api/tasks/:id` { title?, description?, completed? } (Auth)
- `DELETE /api/tasks/:id` (Auth)

Authorization header: `Authorization: Bearer <token>`

## Frontend
Static files are served from `public/`. Open http://localhost:4000 and use the UI to register/login and manage tasks.
