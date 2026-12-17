import { Router } from "express";
import mongoose from "mongoose";
import Payroll from "../models/Payroll.js";
import Employee from "../models/Employee.js";

const router = Router();

const calcNetPay = (basicSalary, allowances = 0, deductions = 0) => {
    const basic = Number(basicSalary) || 0;
    const allow = Number(allowances) || 0;
    const ded = Number(deductions) || 0;
    return Number(Math.max(0, basic + allow - ded).toFixed(2));
};

router.get("/", async (req, res) => {
    try {
        const { month = "", employeeId = "", status = "" } = req.query;
        const filter = {};

        if (month.trim()) {
            filter.month = month.trim();
        }
        if (employeeId && mongoose.Types.ObjectId.isValid(employeeId)) {
            filter.employee = employeeId;
        }
        if (status && status !== "All") {
            filter.status = status;
        }

        const records = await Payroll.find(filter)
            .populate("employee", "name email department designation")
            .sort({ month: -1, createdAt: -1 });

        res.json(records);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch payroll records", details: err.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const { employeeId, month, basicSalary, allowances = 0, deductions = 0, status = "Pending" } = req.body;

        if (!employeeId || !mongoose.Types.ObjectId.isValid(employeeId)) {
            return res.status(400).json({ error: "Valid employeeId is required" });
        }
        if (!month || !month.trim()) {
            return res.status(400).json({ error: "month (YYYY-MM) is required" });
        }
        if (basicSalary === undefined || basicSalary === null || Number(basicSalary) < 0) {
            return res.status(400).json({ error: "Valid basicSalary is required" });
        }

        const empExists = await Employee.findById(employeeId);
        if (!empExists) {
            return res.status(404).json({ error: "Employee not found" });
        }

        const targetMonth = month.trim();
        const existing = await Payroll.findOne({ employee: employeeId, month: targetMonth });
        if (existing) {
            return res.status(409).json({ error: "Payroll record already exists for this employee and month", record: existing });
        }

        const basic = Number(basicSalary);
        const allow = Number(allowances) || 0;
        const ded = Number(deductions) || 0;
        const netPay = calcNetPay(basic, allow, ded);

        const created = await Payroll.create({
            employee: employeeId,
            month: targetMonth,
            basicSalary: basic,
            allowances: allow,
            deductions: ded,
            netPay,
            status,
            paidOn: status === "Paid" ? new Date() : null
        });

        const populated = await created.populate("employee", "name email department designation");
        res.status(201).json(populated);
    } catch (err) {
        res.status(400).json({ error: "Failed to create payroll record", details: err.message });
    }
});

router.patch("/:id/status", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: "Invalid payroll ID" });
        }

        const { status } = req.body;
        if (!["Pending", "Processed", "Paid"].includes(status)) {
            return res.status(400).json({ error: "status must be Pending, Processed, or Paid" });
        }

        const updateFields = {
            status,
            paidOn: status === "Paid" ? new Date() : null
        };

        const updated = await Payroll.findByIdAndUpdate(
            req.params.id,
            { $set: updateFields },
            { new: true, runValidators: true }
        ).populate("employee", "name email department designation");

        if (!updated) {
            return res.status(404).json({ error: "Payroll record not found" });
        }
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: "Failed to update payroll status", details: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: "Invalid payroll ID" });
        }

        const deleted = await Payroll.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: "Payroll record not found" });
        }
        res.json({ message: "Payroll record deleted", id: deleted._id });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete payroll record", details: err.message });
    }
});

export default router;
