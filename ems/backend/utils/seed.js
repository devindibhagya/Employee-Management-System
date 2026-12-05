// Run with: npm run seed
// Wipes existing data and creates a demo admin account, departments, and employees.

import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "../models/User.js";
import Department from "../models/Department.js";
import Employee from "../models/Employee.js";

dotenv.config();

const departments = [
  { name: "Engineering", description: "Builds and maintains our products", color: "#2A9D8F" },
  { name: "Human Resources", description: "People operations and hiring", color: "#E9C46A" },
  { name: "Sales", description: "Client acquisition and growth", color: "#E76F51" },
  { name: "Marketing", description: "Brand and demand generation", color: "#5B7CBB" },
  { name: "Finance", description: "Payroll, budgeting and accounts", color: "#8E7DBE" },
];

const firstNames = ["Nimal", "Kasun", "Ishara", "Dilani", "Ruwan", "Sanduni", "Tharindu", "Amaya", "Chamara", "Nadeesha", "Pasindu", "Hansi"];
const lastNames = ["Perera", "Fernando", "Silva", "Jayawardena", "Rathnayake", "Gunasekara", "Wickramasinghe", "Bandara", "Herath", "Dissanayake"];
const designations = ["Software Engineer", "HR Executive", "Sales Associate", "Marketing Analyst", "Accountant", "Team Lead", "Product Manager", "UI/UX Designer"];

const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomDate = (start, end) => new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB — seeding...");

    await User.deleteMany();
    await Department.deleteMany();
    await Employee.deleteMany();

    await User.create({
      name: "Admin User",
      email: "admin@ems.com",
      password: "admin123",
      role: "admin",
    });

    const createdDepartments = await Department.insertMany(departments);

    const employees = [];
    for (let i = 0; i < 28; i++) {
      const firstName = randomFrom(firstNames);
      const lastName = randomFrom(lastNames);
      const dept = randomFrom(createdDepartments);
      employees.push({
        firstName,
        lastName,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@ems.com`,
        phone: `07${Math.floor(10000000 + Math.random() * 89999999)}`,
        designation: randomFrom(designations),
        department: dept._id,
        salary: Math.floor(45000 + Math.random() * 155000),
        status: randomFrom(["active", "active", "active", "on-leave", "resigned"]),
        gender: randomFrom(["male", "female"]),
        dateOfJoining: randomDate(new Date(2021, 0, 1), new Date()),
        address: "Colombo, Sri Lanka",
        avatarColor: dept.color,
      });
    }
    await Employee.insertMany(employees);

    console.log("Seed complete!");
    console.log("Login with -> email: admin@ems.com | password: admin123");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

run();
