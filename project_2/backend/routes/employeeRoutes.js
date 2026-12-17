import { Router } from "express";
import mongoose from "mongoose";
import Employee from "../models/Employee.js";

const router = Router();

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

router.get("/", async (req, res) => {
    try {
        const { search = "", department = "", status = "" } = req.query;
        const filter = {};

        if (department && department !== "All") {
            filter.department = department;
        }
        if (status && status !== "All") {
            filter.status = status;
        }
        if (search.trim()) {
            const regex = new RegExp(search.trim(), "i");
            filter.$or = [{ name: regex }, { email: regex }, { designation: regex }];
        }

        const employees = await Employee.find(filter).sort({ createdAt: -1 });
        res.json(employees);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch employees", details: err.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const { name, email, phone, department, designation, salary, status } = req.body;
        if (!name || !email || !department || !designation) {
            return res.status(400).json({ error: "name, email, department, and designation are required" });
        }

        const existing = await Employee.findOne({ email: email.toLowerCase().trim() });
        if (existing) {
            return res.status(409).json({ error: "An employee with this email already exists" });
        }

        const created = await Employee.create({
            name,
            email,
            phone,
            department,
            designation,
            salary: Number(salary) || 0,
            status: status || "Active"
        });
        res.status(201).json(created);
    } catch (err) {
        res.status(400).json({ error: "Failed to create employee", details: err.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ error: "Invalid employee ID" });
        }

        const updated = await Employee.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );
        if (!updated) {
            return res.status(404).json({ error: "Employee not found" });
        }
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: "Failed to update employee", details: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ error: "Invalid employee ID" });
        }

        const deleted = await Employee.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: "Employee not found" });
        }
        res.json({ message: "Employee deleted", id: deleted._id });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete employee", details: err.message });
    }
});

export default router;
