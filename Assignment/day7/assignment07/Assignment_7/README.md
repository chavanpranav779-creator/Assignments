# DKTE Course Management System - Assignment 7

Node.js + Express + MySQL implementation of the functions in the assignment:
- Users Management (`users`)
- Courses Management (`courses`)
- Modules Management (`modules`)

## 1. Requirements
- Node.js (LTS recommended)
- MySQL Server running
- MySQL Workbench or MySQL command line

## 2. Database setup
1. Open MySQL Workbench and connect to your MySQL server.
2. Open `database/schema.sql`.
3. Execute the script.
4. The database name is `dkte_cms`.

**Important:** If you already created `users`, `courses`, and `modules` tables, do not blindly change or recreate them. Check that the column names match `database/schema.sql`. This application expects:
- `users`: `user_id, name, email, password, phone, designation, role, status`
- `courses`: `course_id, course_name, description, start_date, end_date, total_planned_hours, status`
- `modules`: `module_id, course_id, module_name, description, planned_hours, status`

Allowed role values: `ADMIN`, `COORDINATOR`, `STAFF`.
Allowed status values: `ACTIVE`, `INACTIVE`.

## 3. Configure connection
1. In this project folder, copy `.env.example`.
2. Rename the copy to `.env`.
3. Open `.env` and enter your actual MySQL password in `DB_PASSWORD`.
4. Keep `DB_NAME=dkte_cms` unless your database has a different name.

Example:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_password
DB_NAME=dkte_cms
DB_PORT=3306
```

## 4. Install and run
Open a terminal inside this project folder:

```bash
npm install
npm start
```

When successful, terminal shows:
```text
Connected to MySQL database: dkte_cms
Server running at http://localhost:3000
```

Open `http://localhost:3000` in a browser. Use Postman to test the API endpoints.

## 5. API endpoints

### Users
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/users` | getAllUsers() |
| GET | `/api/users/1` | getUserById(userId) |
| GET | `/api/users/email/rahul@example.com` | getUserByEmail(email) |
| POST | `/api/users` | createUser(name, email, password, phone, designation, role) |
| PUT | `/api/users/1` | updateUser(userId, name, phone, designation) |
| PATCH | `/api/users/1/status` | updateUserStatus(userId, status) |
| DELETE | `/api/users/1` | deleteUser(userId) |

POST `/api/users` JSON:
```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "temporary-password",
  "phone": "9876543210",
  "designation": "Trainer",
  "role": "STAFF"
}
```

PUT `/api/users/1` JSON:
```json
{
  "name": "Updated Name",
  "phone": "9876543210",
  "designation": "Senior Trainer"
}
```

PATCH `/api/users/1/status` JSON:
```json
{ "status": "INACTIVE" }
```

### Courses
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/courses` | getAllCourses() |
| GET | `/api/courses/1` | getCourseById(courseId) |
| POST | `/api/courses` | createCourse(...) |
| PUT | `/api/courses/1` | updateCourse(...) |
| PATCH | `/api/courses/1/status` | updateCourseStatus(courseId, status) |
| DELETE | `/api/courses/1` | deleteCourse(courseId) |
| GET | `/api/courses/status/ACTIVE` | getCoursesByStatus(status) |

POST `/api/courses` JSON:
```json
{
  "courseName": "Web Development",
  "description": "Full stack web development",
  "startDate": "2026-12-24",
  "endDate": "2027-03-24",
  "totalPlannedHours": 100
}
```

### Modules
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/modules` | getAllModules() |
| GET | `/api/modules/1` | getModuleById(moduleId) |
| GET | `/api/modules/course/1` | getModulesByCourse(courseId) |
| POST | `/api/modules` | createModule(...) |
| PUT | `/api/modules/1` | updateModule(...) |
| PATCH | `/api/modules/1/status` | updateModuleStatus(moduleId, status) |
| DELETE | `/api/modules/1` | deleteModule(moduleId) |

POST `/api/modules` JSON:
```json
{
  "courseId": 1,
  "moduleName": "Node.js and MySQL",
  "description": "Database connectivity module",
  "plannedHours": 20
}
```

## 6. Notes
- All database values are passed through `?` placeholders to avoid SQL injection.
- Password is excluded from GET responses. For a real login system, store a password hash (for example, with bcrypt), not plain text.
- `affectedRows: 0` means no matching row was changed or deleted.
- Deleting a course that still has modules is restricted by the foreign key. Delete its modules first.
- This is a learning assignment API, not a production-authenticated application.
