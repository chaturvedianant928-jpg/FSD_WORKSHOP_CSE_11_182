import { Router } from "express";
import mongoose from "mongoose";
import Department from "../models/Department.js";

const router = Router();

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

router.get("/", async (req, res) => {
    try {
        const departments = await Department.find().sort({ name: 1 });
        res.json(departments);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch departments", details: err.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const { name, code, description, headName, budget, status } = req.body;
        if (!name || !code) {
            return res.status(400).json({ error: "name and code are required" });
        }

        const existing = await Department.findOne({
            $or: [{ name: name.trim() }, { code: code.toUpperCase().trim() }]
        });
        if (existing) {
            return res.status(409).json({ error: "Department name or code already exists" });
        }

        const created = await Department.create({
            name,
            code,
            description,
            headName,
            budget: Number(budget) || 0,
            status: status || "Active"
        });
        res.status(201).json(created);
    } catch (err) {
        res.status(400).json({ error: "Failed to create department", details: err.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ error: "Invalid department ID" });
        }

        const updated = await Department.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            { new: true, runValidators: true }
        );
        if (!updated) {
            return res.status(404).json({ error: "Department not found" });
        }
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: "Failed to update department", details: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        if (!isValidId(req.params.id)) {
            return res.status(400).json({ error: "Invalid department ID" });
        }

        const deleted = await Department.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ error: "Department not found" });
        }
        res.json({ message: "Department deleted", id: deleted._id });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete department", details: err.message });
    }
});

export default router;
