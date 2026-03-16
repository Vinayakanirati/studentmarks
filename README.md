# Student Portal (Spring Boot + React)

This project is a demo student/teacher portal built with:

- **Backend:** Spring Boot + Spring Security + JWT + H2 in-memory database
- **Frontend:** React (Vite) with role-based views for teachers and students

## 🧱 Backend (Java)

### Run

From the project root:

```sh
mvn spring-boot:run
```

The backend runs on:

- `http://localhost:8080`

### API Overview

- `POST /api/auth/login` — authenticate
- `GET /api/students/me` — profile + marks
- `GET /api/students` — list students (teacher/admin)
- `POST /api/marks` — add/update marks (teacher only)
- `GET /api/marks/{studentId}` — view marks for a student (teacher only)
- `GET /api/stats/subject-highest` — highest scorer per subject
- `GET /api/stats/overall-topper` — highest average student

### Demo Accounts

- **Admin:** `admin` / `admin123`
- **Teacher (Maths):** `teacher1` / `teach123`
- **Student:** `student1` / `stud123`

## 🧑‍🎓 Frontend (React)

### Setup

From the project root:

```sh
cd frontend
npm install
npm run dev
```

> If `npm install` is blocked (Windows execution policy), run the command from PowerShell with `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` or use another terminal.

### UI

- `/login` — sign in for teacher or student.
- Teacher dashboard: pick a student roll No and submit marks for your assigned subject.
- Student dashboard: view total, average, and per-subject marks.
- Stats page: see highest scorer per subject & overall topper.
