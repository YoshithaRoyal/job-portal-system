# Job Portal Management System

A full-stack, comprehensive web application designed to connect Job Seekers and Employers securely. Built entirely with **React (Vite)** on the frontend and **Spring Boot (Java)** on the backend, this platform enables end-to-end recruitment lifecycle management.

## 🚀 Features

### **Employer Capabilities**
- **Authentication:** Secure Login & Registration with JWT.
- **Job Management:** Post, Edit, and Delete remote and on-site job listings.
- **Dynamic Dashboard:** Real-time metrics showing total active jobs and candidate counts.
- **Applicant Review:** View all job seekers who applied to a specific posting and download their uploaded resumes directly to your machine.
- **Lifecycle Status:** Update candidate applications to `SHORTLISTED` or `REJECTED`, which dynamically triggers unread notifications on the applicant's dashboard.

### **Job Seeker Capabilities**
- **Profile Configuration:** Update bio, skills, and contact information. 
- **Resume Uploads:** Secure local multipart file uploads allow seekers to attach resumes to their profile.
- **Job Board:** Browse active jobs and apply with a single click.
- **Application Tracking:** Track application status updates (Pending, Shortlisted, Rejected) on the user dashboard.
- **Notifications Engine:** In-app notification bell and unread status alerts instantly inform candidates when an employer makes a decision.

---

## 🛠️ Tech Stack

**Frontend:**
- React 18 (Vite)
- React Router DOM
- Axios for API Client Calls
- Lucide React (Icons)
- Custom CSS Variables for Theming

**Backend:**
- Java 21 / Spring Boot 3.x
- Spring Security + JWT Authentication
- Spring Data JPA + Hibernate
- MySQL Database
- Application local file handling

---

## 💻 Running Locally

### 1. Database Setup
Create a new MySQL database named `job_portal`:
```sql
CREATE DATABASE job_portal;
```
Ensure your `application.properties` credentials match your local MySQL setup (default is usually root/root).

### 2. Backend Initialization
Navigate to the `backend` directory and start the Spring Boot server. It will automatically construct the database schema on port `8081`.
```bash
cd backend
./mvnw spring-boot:run
```

### 3. Frontend Initialization
Navigate to the `frontend` directory, install all Node packages, and launch the Vite development server.
```bash
cd frontend
npm install
npm run dev
```

The application will now be natively accessible at `http://localhost:5173`.
