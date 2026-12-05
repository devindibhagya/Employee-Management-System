import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: "" },
    color: { type: String, default: "#2A9D8F" }, // used as a tag color in the UI
  },
  { timestamps: true }
);

export default mongoose.model("Department", departmentSchema);
