# Student CRUD API

A RESTful API built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** to perform CRUD operations on student data.

## Features

- Create, Read, Update, Delete students
- Input validation using `express-validator`
- Centralized error handling (validation, duplicate key, bad ID)
- Pagination (`?page=1&limit=10`)
- Search across name, email, and course (`?search=john`)
- Environment variables via `.env`
- Proper folder structure

## Project Structure

```
src/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   └── studentController.js  # CRUD logic
├── middleware/
│   └── errorHandler.js    # Global error handler
├── models/
│   └── Student.js         # Mongoose schema
├── routes/
│   └── studentRoutes.js   # Express routes
├── validators/
│   └── studentValidator.js # Request validation
└── server.js              # App entry point
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v16+)
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas URI

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "CRUD API using Node.js"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Copy `.env.example` to `.env` and update if needed:
     ```
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/student_crud_db
     ```

4. **Start the server**
   ```bash
   # Development (auto-restart on changes)
   npm run dev

   # Production
   npm start
   ```

5. The API will be available at `http://localhost:5000`

## API Endpoints

| Method | Endpoint         | Description              |
|--------|------------------|--------------------------|
| GET    | `/`              | Health check             |
| POST   | `/students`      | Create a new student     |
| GET    | `/students`      | Fetch all students       |
| GET    | `/students/:id`  | Fetch a student by ID    |
| PUT    | `/students/:id`  | Update student details   |
| DELETE | `/students/:id`  | Delete a student         |

### Query Parameters (GET /students)

| Param    | Type   | Default | Description                        |
|----------|--------|---------|------------------------------------|
| `page`   | number | 1       | Page number                        |
| `limit`  | number | 10      | Results per page                   |
| `search` | string | —       | Search by name, email, or course   |

### Sample Request Body (POST / PUT)

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "course": "B.Tech"
}
```

### Sample Responses

**Success (201 Created)**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "course": "B.Tech",
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

**Validation Error (400)**
```json
{
  "success": false,
  "errors": [
    { "msg": "Name is required", "path": "name", "location": "body" }
  ]
}
```

## Postman Collection

Import `postman_collection.json` from the repo root into Postman to test all endpoints.

## License

ISC
