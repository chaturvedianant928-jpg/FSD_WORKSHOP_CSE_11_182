import mongoose from "mongoose";

const payrollSchema = new mongoose.Schema(
    {
        employee: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Employee",
            required: true
        },
        month: {
            type: String, // YYYY-MM format, e.g., "2026-12"
            required: true,
            trim: true
        },
        basicSalary: { type: Number, required: true, min: 0 },
        allowances: { type: Number, default: 0, min: 0 },
        deductions: { type: Number, default: 0, min: 0 },
        netPay: { type: Number, required: true, min: 0 },
        status: {
            type: String,
            enum: ["Pending", "Processed", "Paid"],
            default: "Pending"
        },
        paidOn: { type: Date, default: null }
    },
    { timestamps: true }
);

payrollSchema.index({ employee: 1, month: 1 }, { unique: true });

export default mongoose.model("Payroll", payrollSchema);
