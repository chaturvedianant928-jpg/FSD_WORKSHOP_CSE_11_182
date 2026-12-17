import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema(
    {
        employee: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Employee",
            required: true
        },
        leaveType: {
            type: String,
            enum: ["Casual", "Sick", "Earned", "Unpaid"],
            default: "Casual"
        },
        startDate: { type: String, required: true, trim: true }, // YYYY-MM-DD
        endDate: { type: String, required: true, trim: true },   // YYYY-MM-DD
        days: { type: Number, required: true, min: 0.5 },
        reason: { type: String, trim: true, default: "" },
        status: {
            type: String,
            enum: ["Pending", "Approved", "Rejected"],
            default: "Pending"
        }
    },
    { timestamps: true }
);

export default mongoose.model("Leave", leaveSchema);
