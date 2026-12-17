import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./db.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import attendanceRoutes from "./routes/attendanceRoutes.js";
import leavesRoutes from "./routes/leavesRoutes.js";
import payrollRoutes from "./routes/payrollRoutes.js";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ status: "ok", message: "HRMS API running" });
});

app.use("/api/employees", employeeRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/leaves", leavesRoutes);
app.use("/api/payroll", payrollRoutes);

app.post("/api/auth/login", (req, res) => {
    res.status(501).json({ message: "Login endpoint pending" });
});

app.post("/api/auth/register", (req, res) => {
    res.status(501).json({ message: "Register endpoint pending" });
});

await connectDB();

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
