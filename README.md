# Task Management System - Frontend

A responsive task management application developed using Angular and TypeScript. The application allows authenticated users to create, view, update, and delete tasks through RESTful API integration with a Spring Boot backend.

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Route protection using Angular Guards
- HTTP Interceptor for attaching JWT tokens to API requests
- Logout functionality

### Task Management
- Create new tasks
- View all tasks
- Retrieve individual task details
- Update existing tasks
- Delete tasks
- Display task status and due dates

### User Interface
- Responsive dashboard
- Tailwind CSS styling
- Reactive Forms with validation
- Dynamic task status indicators
- Conditional rendering using Angular control flow

## Technology Stack

- Angular
- TypeScript
- Tailwind CSS
- RxJS
- Angular Reactive Forms
- Angular Router
- REST APIs
- JWT Authentication

## Project Structure

```text
src/
└── app/
    ├── core/
    │   ├── guards/
    │   ├── interceptor/
    │   ├── models/
    │   └── service/
    │
    ├── feature/
    │   ├── auth/
    │   │   ├── login/
    │   │   └── signup/
    │   │
    │   └── dashboard/
    │
    ├── app.config.ts
    ├── app.routes.ts
    └── app.ts
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Angular CLI
- Running Spring Boot backend

### Clone the Repository

```bash
git clone YOUR_FRONTEND_REPOSITORY_URL
```

### Navigate to the Project

```bash
cd task-management-frontend
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
ng serve
```

Open the application at:

```text
http://localhost:4200
```

## Backend Integration

The frontend communicates with the Spring Boot backend through REST APIs.

Default backend URL:

```text
http://localhost:8081
```

Ensure that the backend application and database are running before starting the application.

## Authentication Flow

1. Users register using the signup page.
2. Users authenticate using their email and password.
3. The backend validates credentials and returns a JWT.
4. The frontend stores the authentication token.
5. An HTTP Interceptor attaches the token to protected API requests.
6. Angular Guards control access to protected routes.
7. Logout clears the stored authentication data.

## Future Improvements

- Task filtering and searching
- Pagination
- Task status management
- Dashboard analytics
- Improved loading and error handling

## Author

Developed as a full-stack application to demonstrate Angular development, authentication, reactive forms, and REST API integration.
