
const http = require("http");
const EventEmitter = require("events");

// Create event emitter
const myevent = new EventEmitter();

// Store students
const students = [];

// Event listeners
myevent.on("studentAdded", function(student) {
    console.log("New student added!");
    console.log("Name: " + student.name);
});

myevent.on("studentUpdated", function(student) {
    console.log("Student updated: " + student.name);
});

myevent.on("studentReplaced", function(student) {
    console.log("Student replaced: " + student.name);
});

myevent.on("studentDeleted", function(id) {
    console.log("Student deleted with ID: " + id);
});

// Create server
const server = http.createServer(function(req, res) {

    // POST - Add student
    if (req.url === "/students" && req.method === "POST") {

        let body = "";
    
        req.on("data", function(chunk) {
            body = body + chunk;
        });
    
        req.on("end", function() {
    
            const newStudents = JSON.parse(body);
    
            for (let i = 0; i < newStudents.length; i++) {
    
                students.push(newStudents[i]);
    
                myevent.emit("studentAdded", newStudents[i]);
            }
    
            res.writeHead(201, {
                "Content-Type": "text/plain"
            });
    
            res.end("All students added successfully");
    
        });
    }
    
    
    
    // GET - Get all students
    else if (req.url === "/students" && req.method === "GET") {

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(students));
    }

    // GET - Get student by ID
    else if (req.url.startsWith("/students/") && req.method === "GET") {

        const id = Number(req.url.split("/")[2]);

        const student = students.find(function(item) {
            return item.id === id;
        });

        if (student === undefined) {
            res.writeHead(404);
            res.end("Student not found");
            return;
        }

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(student));
    }

    // DELETE - Delete student
    else if (req.url.startsWith("/students/") && req.method === "DELETE") {

        const id = Number(req.url.split("/")[2]);

        const index = students.findIndex(function(item) {
            return item.id === id;
        });

        if (index === -1) {
            res.writeHead(404);
            res.end("Student not found");
            return;
        }

        students.splice(index, 1);

        myevent.emit("studentDeleted", id);

        res.writeHead(200);
        res.end("Student deleted successfully");
    }

    // PATCH - Update selected fields
    else if (req.url.startsWith("/students/") && req.method === "PATCH") {

        const id = Number(req.url.split("/")[2]);

        const index = students.findIndex(function(item) {
            return item.id === id;
        });

        if (index === -1) {
            res.writeHead(404);
            res.end("Student not found");
            return;
        }

        let body = "";

        req.on("data", function(chunk) {
            body = body + chunk;
        });

        req.on("end", function() {

            const updatedData = JSON.parse(body);

            for (let key in updatedData) {
                students[index][key] = updatedData[key];
            }

            myevent.emit("studentUpdated", students[index]);

            res.writeHead(200);
            res.end("Student updated successfully");
        });
    }

    // PUT - Replace complete student
    else if (req.url.startsWith("/students/") && req.method === "PUT") {

        const id = Number(req.url.split("/")[2]);

        const index = students.findIndex(function(item) {
            return item.id === id;
        });

        if (index === -1) {
            res.writeHead(404);
            res.end("Student not found");
            return;
        }

        let body = "";

        req.on("data", function(chunk) {
            body = body + chunk;
        });

        req.on("end", function() {

            const updatedStudent = JSON.parse(body);

            students[index] = updatedStudent;

            myevent.emit("studentReplaced", updatedStudent);

            res.writeHead(200);
            res.end("Student replaced successfully");
        });
    }

    // Invalid route
    else {
        res.writeHead(404);
        res.end("Route not found");
    }

});

// Start server
server.listen(3000, function() {
    console.log("Student Management API running on port 3000");
});
