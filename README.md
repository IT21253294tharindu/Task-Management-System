# Task Management System - Team Workflow App

A full-stack Task Management System built for managing team tasks, assignments, priorities, workflow statuses, and role-based task access. The system allows users to register, log in, create tasks, assign tasks to users, update progress, filter/search tasks, and manage task records with a clean dashboard interface.

## Project Overview

This application helps users or teams manage daily tasks efficiently. It supports authentication, authorization, task CRUD operations, role-based access control, task assignment, workflow tracking, and a modern user interface.

The application includes two main user roles:

* **Admin** - Can view and manage all tasks.
* **User** - Can view tasks created by them or assigned to them.

## Live Demo

Frontend Live URL: https://task-management-system-three-beta.vercel.app/


Backend Live URL: https://task-management-system-vi3t.onrender.com/


GitHub Repository: https://github.com/IT21253294tharindu/Task-Management-System.git

## Sample Demo Accounts


### Admin

```txt
Email: tharindunavi1@gmail.com
Password: 123456
Role: admin
```

### User

```txt
Email: sahannimantha@gmail.com
Password: 123456
Role: user
```


## Features

### Authentication and Authorization

* User registration
* User login
* JWT-based authentication
* Protected routes
* Role-based task visibility
* Password hashing using bcrypt

### Task Management

* Create a new task
* View all accessible tasks
* View task details
* Edit task details
* Delete tasks
* Assign tasks to users
* Track task creator and assigned user

### Task Fields

Each task contains:

* Title
* Description
* Priority
* Status
* Due date
* Assigned user
* Created user
* Created date
* Updated date

### Task Priority Levels

* Low
* Medium
* High

### Task Workflow Statuses

* Open
* In Progress
* Testing
* Blocked
* Done

### Dashboard Features

* Task cards
* Task statistics
* Search by title or description
* Filter by status
* Filter by priority
* Responsive layout
* Clean UI using Tailwind CSS and shadcn/ui

### User Experience Improvements

* Form validation using Formik and Yup
* Success and error alerts using SweetAlert2
* Delete confirmation popup
* Protected frontend routes
* Persistent login using localStorage

## Tech Stack

### Frontend

* React
* Vite
* TypeScript
* React Router DOM
* Axios
* Tailwind CSS
* shadcn/ui
* Formik
* Yup
* SweetAlert2

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JSON Web Token
* bcrypt
* CORS
* dotenv

## Project Structure

```txt
Task-Management-System/
│
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   └── authGuard.js
│   │
│   ├── models/
│   │   ├── user.js
│   │   └── task.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   │
│   ├── .env
│   ├── app.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axiosInstance.ts
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── ProtectedRoute.tsx
│   │   │   └── PublicRoute.tsx
│   │   │
│   │   ├── context/
│   │   │   └── authContext.tsx
│   │   │
│   │   ├── layouts/
│   │   │   └── MainLayout.tsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── CreateTask.tsx
│   │   │   ├── EditTask.tsx
│   │   │   └── TaskDetails.tsx
│   │   │
│   │   ├── types/
│   │   │   └── index.ts
│   │   │
│   │   ├── utils/
│   │   │   └── alerts.ts
│   │   │
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   │
│   ├── .env
│   ├── package.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Before running this project, make sure you have installed:

* Node.js
* npm
* MongoDB Atlas account or local MongoDB
* Git

## Backend Setup

### 1. Navigate to backend folder

```bash
cd backend
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Create `.env` file inside backend folder

```env
MONGO_URL=your_mongodb_connection_string
PORT=5000
SALT=10
JWT_SECRET=your_jwt_secret_key
```

### 4. Start backend server

For development:

```bash
npm run dev
```

or:

```bash
npm start
```

The backend should run on:

```txt
http://localhost:5000
```

## Frontend Setup

### 1. Navigate to frontend folder

```bash
cd frontend
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Create `.env` file inside frontend folder

```env
VITE_API_BASE_URL=http://localhost:5000/
```

### 4. Start frontend development server

```bash
npm run dev
```

The frontend should run on:

```txt
http://localhost:5173
```

## Environment Variables

### Backend `.env`

| Variable     | Description                         |
| ------------ | ----------------------------------- |
| `PORT`       | Backend server port                 |
| `MONGO_URL`  | MongoDB connection string           |
| `JWT_SECRET` | Secret key for JWT token generation |

### Frontend `.env`

| Variable            | Description          |
| ------------------- | -------------------- |
| `VITE_API_BASE_URL` | Backend API base URL |

## API Endpoints

### Authentication Routes

#### Register User

```http
POST /auth/register
```

Request body:

```json
{
  "username": "akith",
  "email": "akithwijesundara@gmail.com",
  "password": "123456",
  "role": "user"
}
```

#### Login User

```http
POST /auth/login
```

Request body:

```json
{
  "email": "akithwijesundara@gmail.com",
  "password": "123456"
}
```

Successful response:

```json
{
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id_here",
    "username": "akith",
    "email": "akith@gmail.com",
  }
}
```

#### Get Users

```http
GET /auth/
```

This endpoint is used in the frontend to load users into the task assignment dropdown.


## Task Routes

### Get All Tasks

```http
GET /tasks
```

Authorization required:

```txt
Bearer Token
```

Behavior:

* Admin can view all tasks.
* User can view tasks created by them or assigned to them.

### Create Task

```http
POST /tasks
```

Authorization required.

Request body:

```json
{
  "title": "Design login page",
  "description": "Create a responsive login page with email and password fields.",
  "Priority": "Medium",
  "status": "Open",
  "DueDate": "2026-07-05",
  "assignedTo": "user_id_here"
}
```

The backend automatically sets:

```txt
createdBy = logged in user id
```

### Get Single Task

```http
GET /tasks/:id
```

### Update Task

```http
PUT /tasks/:id
```

Request body:

```json
{
  "title": "Design login and register pages",
  "description": "Create responsive login and register pages with validation.",
  "Priority": "High",
  "status": "In Progress",
  "DueDate": "2026-07-06",
  "assignedTo": "user_id_here"
}
```

### Delete Task

```http
DELETE /tasks/:id
```

## Role-Based Access Control

The system supports two roles:

### Admin

Admin users can:

* View all tasks
* Create tasks
* Edit tasks
* Delete tasks
* Assign tasks to users

### User

Normal users can:

* View tasks assigned to them
* View tasks created by them
* Create tasks
* Edit accessible tasks
* Delete accessible tasks

## Database Models

### User Model

```js
{
  username: String,
  email: String,
  password: String,
  role: "admin" | "user",
  
}
```

### Task Model

```js
{
  title: String,
  description: String,
  Priority: "Low" | "Medium" | "High",
  status: "Open" | "In Progress" | "Testing" | "Blocked" | "Done",
  DueDate: Date,
  assignedTo: ObjectId,
  createdBy: ObjectId
}
```

## Frontend Pages

### Login Page

* User login form
* Formik form handling
* Yup validation
* SweetAlert2 success/error messages
* Redirects logged-in user to dashboard

### Register Page

* User registration form
* Role selection
* Form validation
* Success alert after registration

### Dashboard Page

* Displays all accessible tasks
* Search tasks by title or description
* Filter tasks by priority
* Filter tasks by status
* Task summary cards
* Edit, view, and delete actions

### Create Task Page

* Create task form
* Assign task to user
* Select priority
* Select status
* Select due date
* Validates due date
* Shows success/error alerts

### Edit Task Page

* Loads selected task details
* Updates task fields
* Validates form inputs
* Shows success/error alerts

### Task Details Page

* Displays full task information
* Shows assigned user
* Shows created user
* Shows status, priority, and due date

## Form Validation

Formik and Yup are used for form validation.

Validation includes:

* Required fields
* Valid email format
* Password minimum length
* Title minimum length
* Description minimum length
* Valid priority
* Valid status
* Required due date
* Due date cannot be in the past
* Assigned user is required

## SweetAlert2 Usage

SweetAlert2 is used for:

* Login success
* Login error
* Registration success
* Registration error
* Task created success
* Task updated success
* Task deleted success
* Delete confirmation
* API error messages


## How to Run the Full Project Locally

Open two terminals.

### Terminal 1 - Backend

```bash
cd backend
npm install
npm run dev
```

### Terminal 2 - Frontend

```bash
cd frontend
npm install
npm run dev
```

Then open:

```txt
http://localhost:5173
```

## Test Flow

1. Register a new user.
2. Login with the registered user.
3. Create a new task.
4. Assign the task to a user.
5. View task in dashboard.
6. Filter tasks by status.
7. Filter tasks by priority.
8. Search task by title.
9. Edit task.
10. View task details.
11. Delete task.
12. Register an Admin account.
13. Login as Admin.
14. Verify that Admin can view all tasks.






## Future Improvements

Possible future enhancements:

* Task comments
* Activity log
* File attachments
* Email notifications
* Team/workspace support
* Pagination
* User profile management
* Admin user management
* Dark mode

## Assignment Requirements Covered

* Functional web application with CRUD operations for tasks
* User registration and login
* Task assignment to users
* Admin and User role system
* Admin can view all tasks
* Users can view assigned or created tasks
* Search and filtering functionality
* Different task statuses
* Clean UI/UX
* Public Git repository
* Deployment-ready frontend and backend
* README with setup instructions, dependencies, and usage

## Author
Tharindu Naveen

## License

This project is developed for assignment and portfolio purposes.
