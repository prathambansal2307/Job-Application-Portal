# Job Application Portal - Backend API

A RESTful API built with Node.js and Express that allows candidates to register, log in, upload resumes, apply to jobs, and view their applications.

## Tech Stack
- Node.js + Express.js
- MongoDB with Mongoose
- JWT Authentication
- Multer (file uploads)
- bcrypt (password hashing)

## Features
- User Registration and Login
- JWT-based Authentication
- Password Hashing using bcrypt
- Resume Upload (PDF)
- View Available Jobs
- Apply for Jobs
- View Submitted Applications
- RESTful API Architecture
  
## Setup & Installation
### 1. Clone the Repository

```bash
git clone https://github.com/prathambansal2307/Job-Application-Portal.git
cd Job-Application-Portal/backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the `.env.example` file and rename it to `.env`.

```bash
cp .env.example .env
```

Then update the values in the `.env` file with your own configuration:

- `MONGODB_URI` - Your MongoDB Atlas connection string
- `JWT_SECRET` - A secure secret key for JWT authentication
- `PORT` - Server port (default: `5000`)

### 4. Start the Server

```bash
npm run dev
```

   
## API Endpoints

### Auth
**POST** `/api/user/register`
Request:
```json
{ "name": "Pratham", "email": "pratham@test.com", "password": "test123" }
```
Response:
```json
{ "message": "User registered successfully", "user": { "id": "...", "name": "Pratham", "email": "pratham@test.com" } }
```

**POST** `/api/user/login`
Request:
```json
{ "email": "pratham@test.com", "password": "test123" }
```
Response:
```json
{ "message": "Login successful", "token": "...", "user": { "id": "...", "name": "Pratham", "email": "pratham@test.com" } }
```

### Resume
**POST** `/api/user/uploadResume` (Protected — requires `Authorization: Bearer <token>`)
Body: `form-data`, key `resume` (file, PDF only)
Response:
```json
{ "message": "Resume uploaded successfully", "resume": "uploads/resume-xxxx.pdf" }
```

### Jobs
**GET** `/api/jobs`
Response: array of job objects

**POST** `/api/jobs`
Request:
```json
{ "title": "Backend Intern", "company": "Potenz", "location": "Ahmedabad", "description": "..." }
```

### Applications
**POST** `/api/applications/apply/:jobId` (Protected)
Response:
```json
{ "message": "Applied successfully", "application": { "...": "..." } }
```

**GET** `/api/applications/my` (Protected)
Response: array of the logged-in user's applications, with job details populated

## Live API
Deployed at: https://job-application-portal-r7c2.onrender.com
