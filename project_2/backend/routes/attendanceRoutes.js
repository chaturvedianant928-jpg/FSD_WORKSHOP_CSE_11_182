import { Router } from "express";
import mongoose from "mongoose";
import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

const router = Router();

const getTodayDateStr = () => new Date().toISOString().slice(0, 10);

router.get("/", async (req, res) => {
    try {
        const { date = "", employeeId = "", status = "" } = req.query;
        const filter = {};

        if (date.trim()) {
            filter.date = date.trim();
        }
        if (employeeId && mongoose.Types.ObjectId.isValid(employeeId)) {
            filter.employee = employeeId;
        }
        if (status && status !== "All") {
            filter.status = status;
        }

        const records = await Attendance.find(filter)
            .populate("employee", "name email department designation")
            .sort({ date: -1, createdAt: -1 });

        res.json(records);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch attendance records", details: err.message });
    }
});

router.post("/checkin", async (req, res) => {
    try {
        const { employeeId, date, notes } = req.body;
        if (!employeeId || !mongoose.Types.ObjectId.isValid(employeeId)) {
            return res.status(400).json({ error: "Valid employeeId is required" });
        }

        const empExists = await Employee.findById(employeeId);
        if (!empExists) {
            return res.status(404).json({ error: "Employee not found" });
        }

        const targetDate = (date || getTodayDateStr()).trim();
        const now = new Date();

        let record = await Attendance.findOne({ employee: employeeId, date: targetDate });
        if (record && record.checkIn) {
            return res.status(409).json({ error: "Already checked in for this date", record });
        }

        if (!record) {
            record = await Attendance.create({
                employee: employeeId,
                date: targetDate,
                checkIn: now,
                status: "Present",
                notes: notes || ""
            });
        } else {
            record.checkIn = now;
            record.status = "Present";
            if (notes) record.notes = notes;
            await record.save();
        }

        const populated = await record.populate("employee", "name email department designation");
        res.status(201).json(populated);
    } catch (err) {
        res.status(400).json({ error: "Failed to check in", details: err.message });
    }
});

router.post("/checkout", async (req, res) => {
    try {
        const { employeeId, date } = req.body;
        if (!employeeId || !mongoose.Types.ObjectId.isValid(employeeId)) {
            return res.status(400).json({ error: "Valid employeeId is required" });
        }

        const targetDate = (date || getTodayDateStr()).trim();
        const record = await Attendance.findOne({ employee: employeeId, date: targetDate });

        if (!record || !record.checkIn) {
            return res.status(404).json({ error: "No check-in found for this employee and date" });
        }

        const now = new Date();
        record.checkOut = now;

        const diffMs = Math.max(0, now.getTime() - new Date(record.checkIn).getTime());
        const hours = Number((diffMs / (1000 * 60 * 60)).toFixed(2));
        record.workHours = hours;
        if (hours < 4) {
            record.status = "Half-Day";
        }

        await record.save();
        const populated = await record.populate("employee", "name email department designation");
        res.json(populated);
    } catch (err) {
        res.status(400).json({ error: "Failed to check out", details: err.message });
    }
});

export default router;
