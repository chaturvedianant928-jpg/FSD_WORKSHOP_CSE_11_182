import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, unique: true, trim: true },
        code: { type: String, required: true, unique: true, uppercase: true, trim: true },
        description: { type: String, trim: true, default: "" },
        headName: { type: String, trim: true, default: "" },
        budget: { type: Number, default: 0, min: 0 },
        status: { type: String, enum: ["Active", "Inactive"], default: "Active" }
    },
    { timestamps: true }
);

export default mongoose.model("Department", departmentSchema);
