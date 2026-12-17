import { Router } from "express";
import Employee from "../models/Employee.js";
import Department from "../models/Department.js";
import Attendance from "../models/Attendance.js";
import Leave from "../models/Leaves.js";
import Payroll from "../models/Payroll.js";

const router = Router();

router.get("/summary", async (req, res) => {
    try {
        const [totalEmployees, totalDepartments, pendingLeaves, attendanceRecords, payrollRecords] =
            await Promise.all([
                Employee.countDocuments(),
                Department.countDocuments(),
                Leave.countDocuments({ status: "Pending" }),
                Attendance.find(),
                Payroll.find()
            ]);

        const presentCount = attendanceRecords.filter((a) => a.status === "Present").length;
        const totalNetPayroll = payrollRecords.reduce((sum, p) => sum + (Number(p.netPay) || 0), 0);

        res.json({
            totalEmployees,
            totalDepartments,
            pendingLeaves,
            attendanceLogs: attendanceRecords.length,
            presentCount,
            payrollRecordsCount: payrollRecords.length,
            totalNetPayroll: Number(totalNetPayroll.toFixed(2))
        });
    } catch (err) {
        res.status(500).json({ error: "Failed to load dashboard summary", details: err.message });
    }
});

export default router;
