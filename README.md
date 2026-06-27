<img width="1915" height="861" alt="Screenshot 2026-06-27 191448" src="https://github.com/user-attachments/assets/f0503e03-9aa3-4d4b-b655-9ce104abe337" /><img width="1916" height="867" alt="Screenshot 2026-06-27 191108" src="https://github.com/user-attachments/assets/1926ba4a-459b-4564-ba40-95391737f38a" /># 📝 CRUD App — PERN Stack CRUD App

A full-stack **Task Manager** web application built with the **PERN stack** (PostgreSQL, Express.js, React, Node.js).
Supports full Create, Read, Update, and Delete operations with a clean and responsive UI.

## 🛠️ Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Frontend   | React 18, Vite, React Router v6 |
| Backend    | Node.js, Express.js     |
| Database   | PostgreSQL               |
| HTTP Client| Axios                   |
| Styling    | Inline CSS              |

---

## ✨ Features

- ✅ View all tasks
- ✅ Add a new task
- ✅ Edit an existing task
- ✅ Delete a task
- ✅ Mark task as Completed / Pending
- ✅ RESTful API with Express
- ✅ PostgreSQL database integration
- ✅ React Router v6 for navigation
- ✅ Error handling on both frontend and backend

---

## 📁 Project Structure

pern-crud-app/

├── server/

│   ├── config/

│   │   └── db.js               # PostgreSQL connection

│   ├── controllers/

│   │   └── taskController.js   # CRUD logic

│   ├── routes/

│   │   └── taskRoutes.js       # API routes

│   ├── middleware/

│   │   └── errorHandler.js     # Global error handler

│   ├── schema.sql              # Database schema

│   ├── index.js                # Server entry point

│   ├── .env.example            # Environment variable template

│   └── package.json

│

└── client/

├── src/

│   ├── api/

│   │   └── taskApi.js      # Axios API calls

│   ├── components/

│   │   ├── TaskForm.jsx    # Create task form

│   │   └── TaskCard.jsx    # Task display card

│   ├── pages/

│   │   ├── Home.jsx        # Home page

│   │   └── EditTask.jsx    # Edit page

│   ├── App.jsx             # Routes setup

│   ├── main.jsx            # React entry point

│   └── index.css           # Global styles

├── index.html

├── vite.config.js

├── .env.example

└── package.json

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have these installed:
- [Node.js](https://nodejs.org/) (v18+)
- [PostgreSQL](https://www.postgresql.org/) (v14+)
- [Git](https://git-scm.com/)

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/pern-crud-app.git
cd pern-crud-app
```

---

### 2. Setup PostgreSQL Database

Open **psql** or **pgAdmin** and run:

```bash
psql -U postgres -f server/schema.sql
```

Or manually run inside psql:

```sql
CREATE DATABASE pern_crud_db;
\c pern_crud_db;

CREATE TABLE tasks (
  id          SERIAL PRIMARY KEY,
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  completed   BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMP DEFAULT NOW(),
  updated_at  TIMESTAMP DEFAULT NOW()
);
```

---

### 3. Setup Backend

```bash
cd server
npm install
```

Create your `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=pern_crud_db
```

Start the server:

```bash
npm run dev
```

Backend runs at: `http://localhost:5000`

---

### 4. Setup Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🔗 API Endpoints

| Method | Endpoint          | Description       |
|--------|-------------------|-------------------|
| GET    | `/api/tasks`      | Get all tasks     |
| GET    | `/api/tasks/:id`  | Get single task   |
| POST   | `/api/tasks`      | Create new task   |
| PUT    | `/api/tasks/:id`  | Update a task     |
| DELETE | `/api/tasks/:id`  | Delete a task     |

---

## 📸 Screenshots
<img width="1916" height="867" alt="Screenshot 2026-06-27 191108" src="https://github.com/user-attachments/assets/27cce8a7-5161-4b9a-b565-bfe41580e446" />
<img width="1917" height="875" alt="Screenshot 2026-06-27 191431" src="https://github.com/user-attachments/assets/105bf174-4873-4b0a-af00-64292b598298" />
<img width="1915" height="861" alt="Screenshot 2026-06-27 191448" src="https://github.com/user-attachments/assets/3bb5bfe9-0e8c-403f-933c-738730fa880c" />




## 👨‍💻 Author

**Rahul Boga**
- GitHub: https://github.com/rahul-boga-19
- LinkedIn: https://www.linkedin.com/in/rahul-boga-40364631a/
---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

##server/.env

PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_NAME=pern_crud_db
