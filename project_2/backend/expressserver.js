//design and develop a centeralised web application to manage empolyee information departments attendance lLeave request payroll. The system must include a React frontend, an Express Node backend, a MongoDB database, secure authentication, and role-based access control. 
// functional mdoule 
//module 1- authentication adn authorisation:
//        user login and registeration 
//        JWT - based authentication
//        password hashing using bcrypt 
//        role based access control 
//        forgot/reset password 
//        module 2- employee management:
//        ///Add, update, view, and delete employee records
//        ///Search and filter employee profiles
//        ///Assign department and designation
//         Maintain active and inactive employee status.
//        Module 3: Department Management System
//        - Create and update departments
//        - Assign department managers
//        - View employees department-wise

//        Module 4: Attendance Management System
//        -employee check in and check out 
//        - record date and time 
//        - calculate total working hours
//        display attendance history for each employee
// generate monthly attendance reports 
//        Module 5: Leave Management System
//        - apply for leave and select leave type 
//         - view leave balance and history
//        - approve or reject leave requests by managers
//        - track request status 
//       Module 6: Payroll Management System
//      mdoule 7= dashbaords and reports
//package.json me jake module kardo commmon js ko
import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./db.js";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ status: "ok", message: "HRMS API running" });
});

app.get("/api/employees", (req, res) => {
    res.send("Employee management system");
});

app.post("/api/auth/login", (req, res) => {
    res.status(501).json({ message: "Login endpoint pending" });
});

app.post("/api/auth/register", (req, res) => {
    res.status(501).json({ message: "Register endpoint pending" });
});

app.post("/api/employees", (req, res) => {
    res.status(501).json({ message: "Create employee endpoint pending" });
});

app.put("/api/employees/:id", (req, res) => {
    res.status(501).json({ message: "Update employee endpoint pending" });
});

app.delete("/api/employees/:id", (req, res) => {
    res.status(501).json({ message: "Delete employee endpoint pending" });
});

app.get("/api/departments", (req, res) => {
    res.status(501).json({ message: "Departments endpoint pending" });
});

app.post("/api/attendance/checkin", (req, res) => {
    res.status(501).json({ message: "Check-in endpoint pending" });
});

app.post("/api/attendance/checkout", (req, res) => {
    res.status(501).json({ message: "Check-out endpoint pending" });
});

app.post("/api/leaves", (req, res) => {
    res.status(501).json({ message: "Leaves endpoint pending" });
});

await connectDB();

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
