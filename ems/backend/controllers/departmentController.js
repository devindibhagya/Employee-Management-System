import Department from "../models/Department.js";
import Employee from "../models/Employee.js";

// @desc   Get all departments (with employee counts)
// @route  GET /api/departments
export const getDepartments = async (req, res) => {
  try {
    const departments = await Department.find().sort({ createdAt: -1 });

    const withCounts = await Promise.all(
      departments.map(async (dept) => {
        const count = await Employee.countDocuments({ department: dept._id });
        return { ...dept.toObject(), employeeCount: count };
      })
    );

    res.json(withCounts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Create a department
// @route  POST /api/departments
export const createDepartment = async (req, res) => {
  try {
    const { name, description, color } = req.body;
    const exists = await Department.findOne({ name });
    if (exists) {
      return res.status(400).json({ message: "A department with this name already exists" });
    }
    const department = await Department.create({ name, description, color });
    res.status(201).json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Update a department
// @route  PUT /api/departments/:id
export const updateDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!department) return res.status(404).json({ message: "Department not found" });
    res.json(department);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Delete a department
// @route  DELETE /api/departments/:id
export const deleteDepartment = async (req, res) => {
  try {
    const inUse = await Employee.countDocuments({ department: req.params.id });
    if (inUse > 0) {
      return res.status(400).json({
        message: `Cannot delete: ${inUse} employee(s) are assigned to this department`,
      });
    }
    const department = await Department.findByIdAndDelete(req.params.id);
    if (!department) return res.status(404).json({ message: "Department not found" });
    res.json({ message: "Department deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
