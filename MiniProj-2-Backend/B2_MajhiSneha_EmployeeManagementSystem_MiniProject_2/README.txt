# Employee Management System - Mini Project 2

## Student Details
Name: Majhi Sneha  
Batch: B2  
Project: Employee Management System (EMS)

---

##  Project Overview
This project is a full-stack Employee Management System developed using:

- ASP.NET Core Web API (.NET 8)
- Entity Framework Core (SQL Server)
- JWT Authentication & Authorization
- Role-based access control (Admin, Viewer)
- NUnit Unit Testing Framework
- HTML, CSS, JavaScript Frontend

---

## Backend (EMS.API)

The backend is built using ASP.NET Core Web API and includes:

### Features
- User Registration & Login (JWT Authentication)
- Role-based Authorization:
  - Admin → Full access (Create, Update, Delete)
  - Viewer → Read-only access
- Employee CRUD operations
- Pagination, Search, Filter
- Dashboard API (statistics)
- Swagger API documentation

---

## Testing (EMS.Tests)

The test project includes:

- Unit tests using NUnit
- Service layer tests
- Controller tests
- Integration tests using in-memory database
- Mocking using Moq

###  Run Tests


## Frontend

The frontend is built using:

- HTML5
- CSS3
- JavaScript

###  Features
- Login/Register UI
- Employee listing page
- Add/Edit/Delete employee (Admin only)
- Dashboard UI
- JWT token-based API calls

---

## ▶ How to Run the Project

### 1. Run Backend (API)
cd EMS.API
dotnet run


Swagger URL:

https://localhost:44308/swagger/index.html

or (published version):

http://localhost:5000/swagger
### 2. Run Frontend
Open:

frontend/index.html

OR use Live Server in VS Code.

---

##  Publish Instructions (Deployment)

To publish the project:


dotnet publish -c Release -o C:\Deploy\EMS.API


Run published API:

cd C:\Deploy\EMS.API
dotnet EMS.API.dll


---

## Submission Structure

### ✔ Source Code ZIP:

EMS-MiniProject2.zip

Contains:
- EMS.API
- EMS.Tests
- frontend
- README.md
- solution (.sln file)

---

### ✔ Published ZIP:

EMS.API_Published.zip

Contains:
- All files from `C:\Deploy\EMS.API`

---

##  Authentication Info

- JWT Token is used for authentication
- Admin role required for Create/Update/Delete operations
- Viewer role can only access read APIs

---

##  Key Features

- Secure JWT Authentication
- Role-based Authorization
- Employee Management (CRUD)
- Pagination + Filtering + Search
- Dashboard Analytics
- Fully tested backend
- Swagger API documentation
