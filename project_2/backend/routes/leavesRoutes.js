import { Router } from "express";
import mongoose from "mongoose";
import Leave from "../models/Leaves.js";
import Employee from "../models/Employee.js";

const router = Router();

const calcDays = (startDate, endDate) => {
    const start = new Date(`${startDate}T00:00:00Z`);
    const end = new Date(`${endDate}T00:00:00Z`);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
        return null;
    }
    const diffDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return diffDays;
};

router.get("/", async (req, res) => {
    try {
        const { status = "", employeeId = "" } = req.query;
        const filter = {};

        if (status && status !== "All") {
            filter.status = status;
        }
        if (employeeId && mongoose.Types.ObjectId.isValid(employeeId)) {
            filter.employee = employeeId;
        }

        const leaves = await Leave.find(filter)
            .populate("employee", "name email department designation")
            .sort({ createdAt: -1 });

        res.json(leaves);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch leave requests", details: err.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const { employeeId, leaveType, startDate, endDate, days, reason } = req.body;
        if (!employeeId || !mongoose.Types.ObjectId.isValid(employeeId)) {
            return res.status(400).json({ error: "Valid employeeId is required" });
        }
        if (!startDate || !endDate) {
            return res.status(400).json({ error: "startDate and endDate are required" });
        }

        const empExists = await Employee.findById(employeeId);
        if (!empExists) {
            return res.status(404).json({ error: "Employee not found" });
        }

        const computedDays = days !== undefined && days !== null && days !== ""
            ? Number(days)
            : calcDays(startDate, endDate);

        if (!computedDays || computedDays < 0.5) {
            return res.status(400).json({ error: "Invalid date range or days count" });
        }

        const created = await Leave.create({
            employee: employeeId,
            leaveType: leaveType || "Casual",
            startDate,
            endDate,
            days: computedDays,
            reason: reason || "",
            status: "Pending"
        });

        const populated = await created.populate("employee", "name email department designation");
        res.status(201).json(populated);
    } catch (err) {
        res.status(400).json({ error: "Failed to submit leave request", details: err.message });
    }
});

router.patch("/:id/status", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: "Invalid leave ID" });
        }

        const { status } = req.body;
        if (!["Pending", "Approved", "Rejected"].includes(status)) {
            return res.status(400).json({ error: "status must be Pending, Approved, or Rejected" });
        }

        const updated = await Leave.findByIdAndUpdate(
            req.params.id,
            { $set: { status } },
            { new: true, runValidators: true }
        ).populate("employee", "name email department designation");

        if (!updated) {
            return res.status(404).json({ error: "Leave request not found" });
        }
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: "Failed to update leave status", details: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ error: "Invalid leave ID" });
        }

        const deleted = await Leave.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: "Leave request not found" });
        }
        res.json({ message: "Leave request deleted", id: deleted._id });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete leave request", details: err.message });
    }
});

export default router;
