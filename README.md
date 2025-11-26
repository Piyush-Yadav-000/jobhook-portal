# Job Portal Application

A modern, full-stack Job Portal platform built with Spring Boot and React, designed to connect employers with job seekers efficiently and seamlessly.

## Table of Contents

- [Project Overview](#project-overview)  
- [Features](#features)  
- [Technology Stack](#technology-stack)  
- [Architecture](#architecture)  
- [Installation](#installation)  
- [Usage](#usage)  
- [API Documentation](#api-documentation)  
- [Authentication & Authorization](#authentication--authorization)  
- [Email Notifications](#email-notifications)  
- [Contributing](#contributing)  
- [License](#license)  
- [Contact](#contact)  

## Project Overview

This Job Portal provides employers with a comprehensive dashboard to post and manage job listings, while candidates can browse and apply for jobs. It supports real-time status updates of applications with email notifications.

The platform aims for a seamless user experience with a clean, responsive UI and robust backend APIs.

## Features

- Employer registration, authentication, and OAuth2 login  
- Employer dashboard for job posting, updating, and deleting  
- Job seeker registration, login, and profile management  
- Browse and search jobs with detailed descriptions  
- Apply to jobs with resume uploads and cover letters  
- Application status tracking with real-time updates  
- Email notifications sent to candidates on status changes  
- Secure authentication via JWT  
- Responsive UI with progressive enhancement  

## Technology Stack

- Backend: Java, Spring Boot, Spring Security, Spring Data JPA  
- Frontend: React, Tailwind CSS, React Router  
- Database: MySQL  
- Authentication: JWT, OAuth2 (Google)  
- Email Service: JavaMailSender with SMTP (e.g. Gmail)  
- Deployment: Docker, Cloud-ready  

## Architecture

The backend exposes RESTful APIs secured with JWT tokens. The frontend is built as a single-page application interacting with the backend asynchronously.

Entities like Jobs, Applications, and Users are modeled in Spring JPA with relational mappings. Application status updates trigger asynchronous email notifications.

## Installation

### Backend

1. Clone the repo:  
git clone https://github.com/yourusername/job-portal.git
cd job-portal/backend

text

2. Configure your database in `src/main/resources/application.properties`:  
spring.datasource.url=jdbc:mysql://localhost:3306/job_portal_db
spring.datasource.username=root
spring.datasource.password=yourpassword

text

3. Configure SMTP mail settings (see documentation in the repo).

4. Build and run backend:  
./mvnw spring-boot:run

text

### Frontend

1. Go to frontend directory:  
cd ../frontend

text

2. Install dependencies:  
npm install

text

3. Start dev server:  
npm start

text

## Usage

- Access the web app at `http://localhost:3000`.  
- Employers can register/login to post jobs.  
- Job seekers can browse jobs and apply.  
- Employers can update application status; job seekers receive email notifications automatically.

## API Documentation

API endpoints follow REST conventions. See `/docs/api.html` or Swagger UI at `/swagger-ui.html` when running backend.

## Authentication & Authorization

- Users authenticate via JWT tokens issued at login.  
- OAuth2 Google login supported for user convenience.  
- Role-based access control: Employers vs Job seekers.

## Email Notifications

Email notifications are sent asynchronously to candidates when their application status changes (Accept, Reject, Shortlist) using JavaMailSender with SMTP.

## Contributing

Contributions welcome! Please open issues or submit pull requests with clear descriptions.

1. Fork the repo  
2. Create a feature branch  
3. Commit your changes  
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

Created by [Your Name] – feel free to reach out!

- Email: your.email@example.com  
- GitHub: [https://github.com/yourusername](https://github.com/yourusername)
