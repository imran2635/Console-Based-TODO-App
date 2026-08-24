# Todo Console App

A command-line task management application built with Node.js and MySQL. Users can register an account, log in, and manage their personal tasks entirely from the terminal.

---

## Prerequisites

- Node.js version 14 or higher
- MySQL server running locally (XAMPP or standalone MySQL)
- npm

---

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd todo_console_based
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example file and fill in your database credentials.

```bash
cp .env.example .env
```

Open `.env` and update the values to match your MySQL setup:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=todo_app
DB_PORT=3306
```

If you are using XAMPP on macOS, the default user is `root` with an empty password, and the port is `3306`. You do not need to create the database manually. The application creates the `todo_app` database and all required tables automatically on first run.

### 4. Run the application

```bash
npm start
```

---

## Features

- User registration with name, email, and password
- Secure login with bcrypt password hashing
- Add tasks with title, description, due date, and priority
- View all tasks for the logged-in user
- Edit any field of an existing task
- Delete a task with a confirmation prompt
- Search tasks by title or description keyword
- Input validation at every step with clear error messages

---

## Application Flow

When the application starts you will see the main menu:

```
Welcome to Todo App

1. Register
2. Login
3. Exit
```

After a successful login you will be taken to the task menu:

```
Todo Menu

1. Add Task
2. View All Tasks
3. Edit Task
4. Delete Task
5. Search Tasks
6. Logout
```

Selecting Logout returns you to the main menu.

---

## Validation Rules

**Registration**
- Name cannot be empty.
- Email must be in a valid format.
- Email must not already be registered.
- Password must be at least 4 characters.

**Login**
- If the email is not found: "Invalid email or password."
- If the password is wrong: "Wrong credential"

**Tasks**
- Task title cannot be empty.
- Priority must be Low, Medium, or High.
- Status must be Pending or Completed.
- Due date must follow the format YYYY-MM-DD.
- Task ID must be a valid number that belongs to the logged-in user.

---

## Project Structure

```
todo_console_based/
├── src/
│   ├── config/
│   │   └── db.js           MySQL connection pool
│   ├── models/
│   │   ├── userModel.js    User database queries
│   │   └── taskModel.js    Task database queries
│   ├── menus/
│   │   ├── mainMenu.js     Register and login console flows
│   │   └── taskMenu.js     Task management console flows
│   ├── utils/
│   │   └── validators.js   Input validation helpers
│   └── init.js             Database and table initialization
├── index.js                Entry point
├── .env.example            Environment variable template
├── .gitignore
├── package.json
└── README.md
```

---

## Database Schema

### users

| Column   | Type         | Notes                  |
|----------|--------------|------------------------|
| id       | INT          | Primary key, auto-increment |
| name     | VARCHAR(255) | Required               |
| email    | VARCHAR(255) | Unique, required       |
| password | VARCHAR(255) | Bcrypt hashed          |

### tasks

| Column      | Type                          | Notes                      |
|-------------|-------------------------------|----------------------------|
| id          | INT                           | Primary key, auto-increment |
| userId      | INT                           | Foreign key to users(id)   |
| title       | VARCHAR(255)                  | Required                   |
| description | TEXT                          | Optional                   |
| dueDate     | DATE                          | Optional, YYYY-MM-DD       |
| priority    | ENUM('Low','Medium','High')   | Required                   |
| status      | ENUM('Pending','Completed')   | Defaults to Pending        |
| createdAt   | TIMESTAMP                     | Set on insert              |
| updatedAt   | TIMESTAMP                     | Updated on every change    |

---

## Environment Variables

| Variable    | Description           | Default   |
|-------------|-----------------------|-----------|
| DB_HOST     | MySQL server host     | localhost |
| DB_USER     | MySQL username        | root      |
| DB_PASSWORD | MySQL password        | (empty)   |
| DB_NAME     | Database name         | todo_app  |
| DB_PORT     | MySQL port            | 3306      |

---

## Security Notes

- Passwords are never stored in plain text. They are hashed with bcrypt before being saved to the database.
- All database queries use parameterized statements to prevent SQL injection.
- The `.env` file is excluded from version control via `.gitignore`.
