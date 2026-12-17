import mongoose from "mongoose";

const attendanceSchema = new mongoose.Schema(
    {
        employee: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Employee",
            required: true
        },
        date: {
            type: String, // YYYY-MM-DD format for clean daily lookup
            required: true,
            trim: true
        },
        checkIn: { type: Date, default: null },
        checkOut: { type: Date, default: null },
        workHours: { type: Number, default: 0, min: 0 },
        status: {
            type: String,
            enum: ["Present", "Half-Day", "Absent", "On Leave"],
            default: "Present"
        },
        notes: { type: String, trim: true, default: "" }
    },
    { timestamps: true }
);

attendanceSchema.index({ employee: 1, date: 1 }, { unique: true });

export default mongoose.model("Attendance", attendanceSchema);
