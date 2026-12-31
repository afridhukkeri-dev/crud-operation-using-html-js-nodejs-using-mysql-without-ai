const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'crudnodejs'
});

const requiredFields = ['firstname', 'lastname', 'email', 'password'];

app.post("/register", (req, res) => {
    const body = req.body || {};
    const missingFields = requiredFields.filter(field =>
        typeof body[field] !== 'string' || body[field].trim() === ''
    );

    if (missingFields.length > 0) {
        return res.status(400).json({
            message: `Missing required fields: ${missingFields.join(', ')}`
        });
    }

    const firstname = body.firstname.trim();
    const lastname = body.lastname.trim();
    const email = body.email.trim();
    const password = body.password;
    const insSql = "INSERT INTO USERS (firstname, lastname, email, password) VALUES (?,?,?,?)";

    db.query(insSql, [firstname, lastname, email, password], (err, result) => {
        if (err) {
            console.error("Error inserting data:", err);

            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ message: "An account with this email already exists" });
            }

            return res.status(500).json({ message: "Error inserting data" });
        }

        return res.status(201).json({
            message: "Data inserted successfully",
            id: result.insertId
        });
    });
});

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
    console.error("Unhandled server error:", err);
    res.status(500).json({ message: "Internal server error" });
});

db.connect(err => {
    if (err) {
        console.error("MySQL connection failed:", err);
        process.exitCode = 1;
        return;
    }

    console.log("MySQL connected");
    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });
});