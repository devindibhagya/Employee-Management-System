import { useEffect, useState, useCallback } from "react";
import { Plus, Pencil, Trash2, Users } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar.jsx";
import Modal from "../components/Modal.jsx";
import api from "../api/axios.js";

const swatches = ["#2A9D8F", "#E9C46A", "#E76F51", "#5B7CBB", "#8E7DBE", "#4A5568"];

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ name: "", description: "", color: swatches[0] });
  const [saving, setSaving] = useState(false);

  const fetchDepartments = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/departments");
      setDepartments(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  const openAdd = () => {
    setEditing(null);
    setForm({ name: "", description: "", color: swatches[0] });
    setModalOpen(true);
  };

  const openEdit = (dept) => {
    setEditing(dept);
    setForm({ name: dept.name, description: dept.description, color: dept.color });
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        await api.put(`/departments/${editing._id}`, form);
        toast.success("Department updated");
      } else {
        await api.post("/departments", form);
        toast.success("Department created");
      }
      setModalOpen(false);
      fetchDepartments();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not save department");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/departments/${deleteTarget._id}`);
      toast.success("Department deleted");
      setDeleteTarget(null);
      fetchDepartments();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not delete department");
    }
  };

  return (
    <div className="flex-1">
      <Navbar
        title="Departments"
        subtitle={`${departments.length} teams in your organization`}
        action={
          <button onClick={openAdd} className="btn-primary">
            <Plus size={16} /> Add department
          </button>
        }
      />

      <div className="p-8">
        {loading ? (
          <p className="text-slate text-sm">Loading departments...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {departments.map((dept) => (
              <div key={dept._id} className="border border-line rounded-lg bg-white p-5">
                <div className="flex items-start justify-between mb-3">
                  <span className="w-3 h-3 rounded-full mt-1.5" style={{ backgroundColor: dept.color }} />
                  <div className="flex gap-1">
                    <button onClick={() => openEdit(dept)} className="p-1.5 text-slate hover:text-teal-dark hover:bg-teal-light rounded-md transition-colors">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => setDeleteTarget(dept)} className="p-1.5 text-slate hover:text-coral hover:bg-coral-light rounded-md transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <p className="font-display text-lg text-ink">{dept.name}</p>
                <p className="text-sm text-slate mt-1 mb-4 line-clamp-2">{dept.description || "No description added"}</p>
                <div className="flex items-center gap-1.5 text-xs text-slate">
                  <Users size={13} />
                  {dept.employeeCount} {dept.employeeCount === 1 ? "employee" : "employees"}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit department" : "Add department"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="field-label">Department name</label>
            <input
              required
              className="field-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Engineering"
            />
          </div>
          <div>
            <label className="field-label">Description</label>
            <textarea
              rows={3}
              className="field-input resize-none"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="What does this team do?"
            />
          </div>
          <div>
            <label className="field-label">Tag color</label>
            <div className="flex gap-2">
              {swatches.map((color) => (
                <button
                  type="button"
                  key={color}
                  onClick={() => setForm({ ...form, color })}
                  className={`w-8 h-8 rounded-full transition-transform ${form.color === color ? "ring-2 ring-offset-2 ring-ink scale-105" : ""}`}
                  style={{ backgroundColor: color }}
                  aria-label={`Choose color ${color}`}
                />
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? "Saving..." : editing ? "Save changes" : "Create department"}
            </button>
          </div>
        </form>
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete department">
        <p className="text-sm text-ink">
          Are you sure you want to delete <strong>{deleteTarget?.name}</strong>? This can't be undone.
        </p>
        <div className="flex justify-end gap-3 mt-6">
          <button className="btn-secondary" onClick={() => setDeleteTarget(null)}>Cancel</button>
          <button className="btn-danger" onClick={handleDelete}>Delete department</button>
        </div>
      </Modal>
    </div>
  );
};

export default Departments;
