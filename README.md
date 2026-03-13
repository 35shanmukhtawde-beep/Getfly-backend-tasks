
# Getfly Backend Developer Intern Task

REST API for managing Users, Projects, and Daily Progress Reports (DPR).

## Tech Stack
- **Language**: Node.js (Express)
- **Database**: MySQL
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens)

## Setup Instructions

### 1. Database Setup (MySQL)
- Ensure MySQL is installed and running.
- Create a database named `getfly_intern_db`.
- (The application will automatically create the tables on its first run).

### 2. Environment Variables
- Copy `.env.example` to `.env`.
- Update the database credentials and `JWT_SECRET`.

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the Server
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /auth/register` - Create user account
- `POST /auth/login` - Login to receive JWT token

### Projects
- `POST /projects` - Create project (Admin/Manager only)
- `GET /projects` - List all projects
- `GET /projects/:id` - Get single project with tasks and DPRs
- `PUT /projects/:id` - Update project (Admin/Manager only)
- `DELETE /projects/:id` - Delete project (Admin only)

### Daily Progress Reports (DPR)
- `POST /projects/:id/dpr` - Create DPR for project
- `GET /projects/:id/dpr` - List DPRs for project

## Example API Requests

### 1. Register User
```bash
curl -X POST http://localhost:5000/auth/register -H "Content-Type: application/json" -d "{\"name\": \"Admin User\", \"email\": \"admin@example.com\", \"password\": \"password123\", \"phone\": \"1234567890\", \"role\": \"admin\"}"
```

### 2. Login
```bash
curl -X POST http://localhost:5000/auth/login -H "Content-Type: application/json" -d "{\"email\": \"admin@example.com\", \"password\": \"password123\"}"
```

### 3. Create Project (Requires Token)
```bash
curl -X POST http://localhost:5000/projects -H "Authorization: Bearer <YOUR_TOKEN>" -H "Content-Type: application/json" -d "{\"name\": \"Smart Inventory Project\", \"description\": \"A project to manage warehouse inventory.\", \"start_date\": \"2026-04-01\", \"end_date\": \"2026-10-01\", \"budget\": 50000.00, \"location\": \"New York Warehouse\", \"status\": \"planned\"}"
```

**Note:** For a complete list of tested API requests, please refer to the included `Getfly_Intern_Task.postman_collection.json` file.

