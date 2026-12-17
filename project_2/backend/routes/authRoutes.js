import { Router } from "express";
import crypto from "crypto";
import User from "../models/User.js";

const router = Router();

const hashPassword = (password) => {
    const salt = crypto.randomBytes(16).toString("hex");
    const derived = crypto.scryptSync(password, salt, 64).toString("hex");
    return `${salt}:${derived}`;
};

const verifyPassword = (password, storedHash) => {
    if (!storedHash || !storedHash.includes(":")) return false;
    const [salt, originalHex] = storedHash.split(":");
    const derivedBuf = crypto.scryptSync(password, salt, 64);
    const originalBuf = Buffer.from(originalHex, "hex");
    if (derivedBuf.length !== originalBuf.length) return false;
    return crypto.timingSafeEqual(derivedBuf, originalBuf);
};

router.post("/register", async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        if (!name || !name.trim() || !email || !email.trim() || !password) {
            return res.status(400).json({ error: "name, email, and password are required" });
        }
        if (String(password).length < 6) {
            return res.status(400).json({ error: "Password must be at least 6 characters long" });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existing = await User.findOne({ email: normalizedEmail });
        if (existing) {
            return res.status(409).json({ error: "Email is already registered" });
        }

        const allowedRoles = ["Admin", "HR", "Employee"];
        const safeRole = allowedRoles.includes(role) ? role : "HR";

        const created = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashPassword(String(password)),
            role: safeRole
        });

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: created._id,
                name: created.name,
                email: created.email,
                role: created.role
            }
        });
    } catch (err) {
        res.status(400).json({ error: "Failed to register user", details: err.message });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !email.trim() || !password) {
            return res.status(400).json({ error: "email and password are required" });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail });
        if (!user || !verifyPassword(String(password), user.password)) {
            return res.status(401).json({ error: "Invalid email or password" });
        }

        const token = crypto.randomBytes(24).toString("hex");

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (err) {
        res.status(500).json({ error: "Failed to login", details: err.message });
    }
});

export default router;
