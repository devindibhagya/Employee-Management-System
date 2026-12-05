import Employee from "../models/Employee.js";
import Department from "../models/Department.js";

// @desc   Get all employees (supports ?search=&department=&status=&page=&limit=)
// @route  GET /api/employees
export const getEmployees = async (req, res) => {
  try {
    const { search = "", department = "", status = "", page = 1, limit = 10 } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: "i" } },
        { lastName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { designation: { $regex: search, $options: "i" } },
      ];
    }
    if (department) query.department = department;
    if (status) query.status = status;

    const pageNum = Math.max(parseInt(page), 1);
    const limitNum = Math.max(parseInt(limit), 1);

    const total = await Employee.countDocuments(query);
    const employees = await Employee.find(query)
      .populate("department", "name color")
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum);

    res.json({
      employees,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get single employee
// @route  GET /api/employees/:id
export const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate("department", "name color");
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Create employee
// @route  POST /api/employees
export const createEmployee = async (req, res) => {
  try {
    const exists = await Employee.findOne({ email: req.body.email });
    if (exists) {
      return res.status(400).json({ message: "An employee with this email already exists" });
    }
    const employee = await Employee.create(req.body);
    const populated = await employee.populate("department", "name color");
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Update employee
// @route  PUT /api/employees/:id
export const updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("department", "name color");
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Delete employee
// @route  DELETE /api/employees/:id
export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Dashboard summary stats
// @route  GET /api/employees/stats/summary
export const getDashboardStats = async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();
    const activeEmployees = await Employee.countDocuments({ status: "active" });
    const onLeave = await Employee.countDocuments({ status: "on-leave" });
    const totalDepartments = await Department.countDocuments();

    const payrollAgg = await Employee.aggregate([
      { $group: { _id: null, total: { $sum: "$salary" } } },
    ]);
    const monthlyPayroll = payrollAgg[0]?.total || 0;

    const departments = await Department.find();
    const departmentBreakdown = await Promise.all(
      departments.map(async (dept) => ({
        name: dept.name,
        color: dept.color,
        count: await Employee.countDocuments({ department: dept._id }),
      }))
    );

    const genderAgg = await Employee.aggregate([
      { $group: { _id: "$gender", count: { $sum: 1 } } },
    ]);

    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
    sixMonthsAgo.setDate(1);
    const recentHires = await Employee.aggregate([
      { $match: { dateOfJoining: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: "$dateOfJoining" }, month: { $month: "$dateOfJoining" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]);

    res.json({
      totalEmployees,
      activeEmployees,
      onLeave,
      totalDepartments,
      monthlyPayroll,
      departmentBreakdown,
      genderBreakdown: genderAgg,
      recentHires,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
