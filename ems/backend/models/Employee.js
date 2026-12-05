import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, default: "" },
    designation: { type: String, required: true, trim: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true },
    salary: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["active", "on-leave", "resigned"], default: "active" },
    gender: { type: String, enum: ["male", "female", "other"], default: "other" },
    dateOfJoining: { type: Date, required: true },
    address: { type: String, default: "" },
    avatarColor: { type: String, default: "#2A9D8F" }, // used for initials avatar
  },
  { timestamps: true }
);

employeeSchema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.lastName}`;
});
employeeSchema.set("toJSON", { virtuals: true });
employeeSchema.set("toObject", { virtuals: true });

export default mongoose.model("Employee", employeeSchema);
