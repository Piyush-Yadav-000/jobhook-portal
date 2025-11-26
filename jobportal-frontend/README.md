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
