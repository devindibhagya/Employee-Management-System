import { useEffect, useState, useCallback } from "react";
import { Search, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar.jsx";
import EmployeeTable from "../components/EmployeeTable.jsx";
import Modal from "../components/Modal.jsx";
import AddEditEmployee from "./AddEditEmployee.jsx";
import EmployeeProfile from "./EmployeeProfile.jsx";
import api from "../api/axios.js";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchDepartments = useCallback(async () => {
    const { data } = await api.get("/departments");
    setDepartments(data);
  }, []);

  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/employees", {
        params: { search, department: deptFilter, status: statusFilter, page, limit: 8 },
      });
      setEmployees(data.employees);
      setPages(data.pages);
      setTotal(data.total);
    } catch (error) {
      toast.error("Could not load employees");
    } finally {
      setLoading(false);
    }
  }, [search, deptFilter, statusFilter, page]);

  useEffect(() => {
    fetchDepartments();
  }, [fetchDepartments]);

  useEffect(() => {
    const timeout = setTimeout(fetchEmployees, 300); // debounce search
    return () => clearTimeout(timeout);
  }, [fetchEmployees]);

  const handleSaved = () => {
    setModalOpen(false);
    setEditingEmployee(null);
    fetchEmployees();
  };

  const handleDelete = async () => {
    try {
      await api.delete(`/employees/${deleteTarget._id}`);
      toast.success("Employee removed");
      setDeleteTarget(null);
      fetchEmployees();
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not delete employee");
    }
  };

  return (
    <div className="flex-1">
      <Navbar
        title="Employees"
        subtitle={`${total} people in your organization`}
        action={
          <button
            onClick={() => {
              setEditingEmployee(null);
              setModalOpen(true);
            }}
            className="btn-primary"
          >
            <Plus size={16} /> Add employee
          </button>
        }
      />

      <div className="p-8">
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-light" />
            <input
              type="text"
              placeholder="Search by name, email, role..."
              className="field-input pl-10"
              value={search}
              onChange={(e) => {
                setPage(1);
                setSearch(e.target.value);
              }}
            />
          </div>
          <select
            className="field-input sm:w-48"
            value={deptFilter}
            onChange={(e) => {
              setPage(1);
              setDeptFilter(e.target.value);
            }}
          >
            <option value="">All departments</option>
            {departments.map((d) => (
              <option key={d._id} value={d._id}>{d.name}</option>
            ))}
          </select>
          <select
            className="field-input sm:w-40"
            value={statusFilter}
            onChange={(e) => {
              setPage(1);
              setStatusFilter(e.target.value);
            }}
          >
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="on-leave">On leave</option>
            <option value="resigned">Resigned</option>
          </select>
        </div>

        {loading ? (
          <div className="border border-line rounded-lg bg-white py-16 text-center text-slate text-sm">
            Loading employees...
          </div>
        ) : (
          <EmployeeTable
            employees={employees}
            onEdit={(emp) => {
              setEditingEmployee(emp);
              setModalOpen(true);
            }}
            onDelete={setDeleteTarget}
            onRowClick={setViewingEmployee}
          />
        )}

        {pages > 1 && (
          <div className="flex items-center justify-between mt-5">
            <p className="text-sm text-slate">Page {page} of {pages}</p>
            <div className="flex gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-secondary !px-3 !py-2 disabled:opacity-40"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => setPage((p) => Math.min(pages, p + 1))}
                disabled={page === pages}
                className="btn-secondary !px-3 !py-2 disabled:opacity-40"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingEmployee ? "Edit employee" : "Add employee"}
        wide
      >
        <AddEditEmployee
          departments={departments}
          employee={editingEmployee}
          onSaved={handleSaved}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>

      <Modal open={!!viewingEmployee} onClose={() => setViewingEmployee(null)} title="Employee profile">
        {viewingEmployee && <EmployeeProfile employee={viewingEmployee} />}
      </Modal>

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Remove employee">
        <p className="text-sm text-ink">
          Are you sure you want to remove <strong>{deleteTarget?.firstName} {deleteTarget?.lastName}</strong>? This can't be undone.
        </p>
        <div className="flex justify-end gap-3 mt-6">
          <button className="btn-secondary" onClick={() => setDeleteTarget(null)}>Cancel</button>
          <button className="btn-danger" onClick={handleDelete}>Remove employee</button>
        </div>
      </Modal>
    </div>
  );
};

export default Employees;
