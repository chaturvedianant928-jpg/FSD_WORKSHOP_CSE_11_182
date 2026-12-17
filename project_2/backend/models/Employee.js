import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        phone: { type: String, trim: true, default: "" },
        department: { type: String, required: true, trim: true },
        designation: { type: String, required: true, trim: true },
        salary: { type: Number, default: 0, min: 0 },
        status: { type: String, enum: ["Active", "Inactive"], default: "Active" },
        joinedAt: { type: Date, default: Date.now }
    },
    { timestamps: true }
);

export default mongoose.model("Employee", employeeSchema);
