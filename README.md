# Student Management API

A RESTful Student Management API built using **Node.js core modules** (`http` and `events`). This project demonstrates fundamental backend development concepts, including HTTP methods, CRUD operations, request handling, and event-driven programming.

## Features

- Create multiple student records in a single request.
- Retrieve all students.
- Retrieve a student by ID.
- Update selected student fields.
- Replace an existing student record.
- Delete a student record.
- Event-driven logging using Node.js EventEmitter.

## Tech Stack

- Node.js
- HTTP Module
- Events Module (EventEmitter)
- Postman

## Project Structure

```text
student-management-api/
├── screenshots/
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/ Raj-18-45/student-management-api.git
```

Replace the URL above with your actual repository URL after creating it.

**2. Navigate to the project directory**

```bash
cd student-management-api
```

**3. Start the server**

```bash
npm start
```

The server runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Add multiple students |
| GET | `/students` | Get all students |
| GET | `/students/:id` | Get student by ID |
| PATCH | `/students/:id` | Update selected fields |
| PUT | `/students/:id` | Replace student record |
| DELETE | `/students/:id` | Delete student |

## Event Handling

Node.js EventEmitter is used to generate events when student records change.

| Event | Trigger |
|---|---|
| `studentAdded` | A student is added |
| `studentUpdated` | Student details are updated |
| `studentReplaced` | A student record is replaced |
| `studentDeleted` | A student is deleted |

## Screenshots

### Create Students
![Create Students](screenshots/01-create-student.png)

### Get All Students
![Get All Students](screenshots/02-get-all-students.png)

### Get Student by ID
![Get Student by ID](screenshots/03-get-student-by-id.png)

### Update Student
![Update Student](screenshots/04-update-student.png)

### Replace Student
![Replace Student](screenshots/05-replace-student.png)

### Delete Student
![Delete Student](screenshots/06-delete-student.png)

### Event Handling
![Event Handling](screenshots/07-event-handling.png)

## Important Note

This project uses an in-memory array for storing student records. Data is reset whenever the server restarts. Database integration can be added in a future version.

## Learning Outcomes

- Understanding how HTTP servers work in Node.js.
- Implementing CRUD operations.
- Handling HTTP requests and responses.
- Working with Node.js EventEmitter.
- Testing REST API endpoints using Postman.

---

**Author:** Sumit Raj