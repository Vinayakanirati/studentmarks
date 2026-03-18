# Student Portal (Spring Boot + React)

This project is a demo student/teacher portal built with React and Spring Boot.

## 🏗️ System Architecture

The application follows a standard client-server architecture:
- **Frontend (Client):** React Single Page Application (SPA) built with Vite (running on port `5173`). It communicates with the backend via RESTful APIs and uses role-based views to show different interfaces for Students, Teachers, and Admins.
- **Backend (Server):** Spring Boot REST API (running on port `8081`). It handles business logic, authentication/authorization (using JWT), and data access.
- **Database:** MySQL relational database for persistent storage of users, subjects, and marks.

## 📦 Modules Used

### Backend (Java/Spring Boot)
- **Spring Boot Starter Web:** For building RESTful web services.
- **Spring Boot Starter Data JPA:** For database interactions using Hibernate.
- **Spring Boot Starter Security:** For authentication and authorization.
- **JJWT (JSON Web Token):** For stateless, token-based role authentication.
- **Spring Boot Starter Validation:** For validating incoming request data limits.
- **MySQL Connector/J:** JDBC driver for connecting to the MySQL database.

### Frontend (React/Vite)
- **React (v18):** Core UI library for building the components.
- **Vite:** High-performance frontend tooling and bundler.
- **React Router DOM:** For client-side routing.
- **clsx:** For conditionally joining CSS class names.

## 🗄️ DB Connectivity Guide (Localhost)

To run the backend locally, you need a running MySQL Database instance.

1. **Install MySQL:** Ensure MySQL Server is installed and started on your machine on port `3306`.
2. **Database Configuration:**
   The backend is configured to automatically connect to `student_db`. If it does not exist, the server will try to create one (`createDatabaseIfNotExist=true`).
   - **Database URL:** `jdbc:mysql://localhost:3306/student_db`
   - **Username:** `root`
   - **Password:** `1234`
3. **Changing Credentials:**
   If your local MySQL uses a different username or password, update the following lines in `src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

## 🧱 Backend (Java)

### Run

From the project root:

```sh
mvn spring-boot:run
```

The backend runs on:

- `http://localhost:8081` (Uses port 8081 if 8080 is in use locally)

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
