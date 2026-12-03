# StudentHub - Student Registration System

A small MERN-stack web app for a college MCA mini-project. One administrator logs in and manages student records (add, view, search, edit, delete). All data is stored permanently in MongoDB.

## Features

- Secure admin login (JWT, bcrypt-hashed password), logout, protected pages
- Dashboard with total student count (from MongoDB) and the 5 most recent registrations
- Register students with frontend and backend validation
- Student list with search by name, roll number or email
- View details, edit (modal) and delete (confirmation dialog)
- Light/dark theme saved in `localStorage`
- Responsive layout (sidebar becomes a drawer on mobile, table scrolls sideways)
- Toast notifications, loading, empty and error states

## Technology stack

| Part | Tools |
|------|-------|
| Frontend | React (Vite), JavaScript, Tailwind CSS 3, React Router DOM, Axios, Lucide React, React Toastify |
| Backend | Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs, dotenv, cors |

## Folder structure

```
student-registration-system/
  backend/
    config/db.js                  MongoDB connection
    controllers/                  authController.js, studentController.js
    middleware/authMiddleware.js  JWT check
    models/                       Admin.js, Student.js
    routes/                       authRoutes.js, studentRoutes.js
    scripts/seedAdmin.js          creates the admin account
    server.js                     app entry point
    .env.example
  frontend/
    src/
      components/                 Sidebar, Navbar, Layout, Modal, StudentForm, StudentTable,
                                  EditStudentModal, ViewStudentModal, DeleteConfirmation, ProtectedRoute
      pages/                      Login, Dashboard, Students, AddStudent
      services/api.js             Axios instance + error helper
      context/                    AuthContext.jsx, ThemeContext.jsx
      App.jsx  main.jsx  index.css
```

## Installation

Requirements: Node.js 18 or newer, and MongoDB (local or Atlas).

### 1. MongoDB setup

Pick one:

- **Local MongoDB:** install MongoDB Community Server, start it, and use `mongodb://127.0.0.1:27017/student_registration`.
- **MongoDB Atlas (cloud):** create a free cluster, add a database user, allow your IP under Network Access, click Connect > Drivers, and copy the connection string. Replace `<password>` with your user's password and add a database name, e.g. `...mongodb.net/student_registration?retryWrites=true&w=majority`.

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env        # Windows: copy .env.example .env
```

Open the new `.env` file and fill in your own values (this file is ignored by Git and must never be uploaded):

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=replace_with_a_long_random_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace_with_a_secure_password
```

Generate a strong secret with: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`

### 3. Create the admin account

```bash
npm run seed:admin
```

This reads `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`, hashes the password with bcrypt and saves the admin in MongoDB. Run it once. The password (min. 8 characters) is never stored as plain text and is not in the source code.

### 4. Frontend setup

```bash
cd frontend
npm install
```

## Running the app

Use two terminals:

```bash
# Terminal 1 - backend (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 - frontend (http://localhost:5173)
cd frontend
npm run dev
```

Open http://localhost:5173 and log in with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you put in `.env`.

Troubleshooting: if port 5000 is already used (common on macOS), change `PORT` in `backend/.env` and the proxy target in `frontend/vite.config.js` to match.

## API endpoints

All `/api/students` routes need the header `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Log in, returns JWT |
| GET | `/api/auth/me` | Current admin |
| GET | `/api/students?search=text` | List students (optional search) |
| GET | `/api/students/stats` | Total count + 5 recent students |
| GET | `/api/students/:id` | One student |
| POST | `/api/students` | Register a student |
| PUT | `/api/students/:id` | Update a student |
| DELETE | `/api/students/:id` | Delete a student |

Status codes: 400 validation error, 401 not logged in / bad credentials, 404 student not found, 409 duplicate roll number, 500 server error.

## Test checklist

1. Log in with correct credentials - reaches the dashboard.
2. Log in with a wrong password - "Invalid email or password".
3. Submit the empty registration form - every field shows an error.
4. Enter an invalid email (e.g. `abc@`) - email error.
5. Enter a phone with fewer than 10 digits - phone error.
6. Register the same roll number twice - "Roll number already exists".
7. Register a valid student - success toast, redirect to list.
8. Refresh the page - the student is still there (stored in MongoDB).
9. Search by name, roll number and email.
10. Edit a student and save - list updates.
11. Delete a student - confirm dialog, then removed.
12. Dashboard total changes after add/delete.
13. Log out, then open `/students` - redirected to login.
14. Resize to phone width - drawer menu, stacked form, scrollable table.
15. Toggle dark mode and refresh - theme is remembered.

## Viva quick notes

- **Why JWT?** The server stays stateless. After login the server signs a token with `JWT_SECRET`; the browser sends it on every request and the `protect` middleware verifies it.
- **Why bcrypt?** Passwords are hashed with a salt, so even the database owner cannot read them. Login uses `bcrypt.compare`.
- **Where is validation?** In React for quick feedback, and again in the Mongoose schema (`required`, `match`, `enum`, `min/max`) because the browser can be bypassed.
- **How is the duplicate roll number blocked?** `unique: true` creates a MongoDB unique index; error code 11000 is mapped to HTTP 409.
- **How are routes protected?** Frontend: `ProtectedRoute` redirects to `/login`. Backend: `router.use(protect)` on all student routes.
- **How does dark mode work?** `ThemeContext` toggles the `dark` class on `<html>`; Tailwind `dark:` classes react to it; the choice is saved in `localStorage`.
- **Why is `/stats` above `/:id` in the routes?** Express matches in order; otherwise "stats" would be treated as an id.
