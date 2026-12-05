import { useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios.js";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  designation: "",
  department: "",
  salary: "",
  status: "active",
  gender: "other",
  dateOfJoining: new Date().toISOString().slice(0, 10),
  address: "",
};

const AddEditEmployee = ({ departments, employee, onSaved, onCancel }) => {
  const [form, setForm] = useState(
    employee
      ? {
          ...employee,
          department: employee.department?._id || employee.department,
          dateOfJoining: employee.dateOfJoining?.slice(0, 10),
        }
      : { ...emptyForm, department: departments[0]?._id || "" }
  );
  const [saving, setSaving] = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, salary: Number(form.salary) };
      if (employee) {
        await api.put(`/employees/${employee._id}`, payload);
        toast.success("Employee updated");
      } else {
        await api.post("/employees", payload);
        toast.success("Employee added");
      }
      onSaved();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save employee");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="field-label">First name</label>
          <input required className="field-input" value={form.firstName} onChange={update("firstName")} />
        </div>
        <div>
          <label className="field-label">Last name</label>
          <input required className="field-input" value={form.lastName} onChange={update("lastName")} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="field-label">Email</label>
          <input type="email" required className="field-input" value={form.email} onChange={update("email")} />
        </div>
        <div>
          <label className="field-label">Phone</label>
          <input className="field-input" value={form.phone} onChange={update("phone")} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="field-label">Designation</label>
          <input required className="field-input" value={form.designation} onChange={update("designation")} placeholder="e.g. Software Engineer" />
        </div>
        <div>
          <label className="field-label">Department</label>
          <select required className="field-input" value={form.department} onChange={update("department")}>
            {departments.map((d) => (
              <option key={d._id} value={d._id}>{d.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="field-label">Salary (Rs.)</label>
          <input type="number" min="0" required className="field-input" value={form.salary} onChange={update("salary")} />
        </div>
        <div>
          <label className="field-label">Status</label>
          <select className="field-input" value={form.status} onChange={update("status")}>
            <option value="active">Active</option>
            <option value="on-leave">On leave</option>
            <option value="resigned">Resigned</option>
          </select>
        </div>
        <div>
          <label className="field-label">Gender</label>
          <select className="field-input" value={form.gender} onChange={update("gender")}>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="field-label">Date of joining</label>
          <input type="date" required className="field-input" value={form.dateOfJoining} onChange={update("dateOfJoining")} />
        </div>
        <div>
          <label className="field-label">Address</label>
          <input className="field-input" value={form.address} onChange={update("address")} placeholder="City, Country" />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-3">
        <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? "Saving..." : employee ? "Save changes" : "Add employee"}
        </button>
      </div>
    </form>
  );
};

export default AddEditEmployee;
