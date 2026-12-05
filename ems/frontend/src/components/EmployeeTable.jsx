import { Pencil, Trash2 } from "lucide-react";

const statusStyles = {
  active: "bg-teal-light text-teal-dark",
  "on-leave": "bg-amber-light text-ink",
  resigned: "bg-coral-light text-coral",
};

const statusLabel = {
  active: "Active",
  "on-leave": "On leave",
  resigned: "Resigned",
};

const initials = (first, last) => `${first?.[0] || ""}${last?.[0] || ""}`.toUpperCase();

const EmployeeTable = ({ employees, onEdit, onDelete, onRowClick }) => {
  if (employees.length === 0) {
    return (
      <div className="border border-line rounded-lg bg-white py-16 text-center">
        <p className="text-ink font-medium">No employees match your filters</p>
        <p className="text-slate text-sm mt-1">Try adjusting your search or add a new employee</p>
      </div>
    );
  }

  return (
    <div className="border border-line rounded-lg bg-white overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left text-slate">
            <th className="font-medium px-5 py-3.5">Employee</th>
            <th className="font-medium px-5 py-3.5">Department</th>
            <th className="font-medium px-5 py-3.5">Designation</th>
            <th className="font-medium px-5 py-3.5">Status</th>
            <th className="font-medium px-5 py-3.5">Salary</th>
            <th className="font-medium px-5 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr
              key={emp._id}
              className="border-b border-line last:border-0 hover:bg-parchment/50 cursor-pointer transition-colors"
              onClick={() => onRowClick(emp)}
            >
              <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0"
                    style={{ backgroundColor: emp.avatarColor || "#2A9D8F" }}
                  >
                    {initials(emp.firstName, emp.lastName)}
                  </div>
                  <div>
                    <p className="text-ink font-medium">{emp.firstName} {emp.lastName}</p>
                    <p className="text-slate text-xs">{emp.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3.5 text-ink">{emp.department?.name || "—"}</td>
              <td className="px-5 py-3.5 text-ink">{emp.designation}</td>
              <td className="px-5 py-3.5">
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusStyles[emp.status]}`}>
                  {statusLabel[emp.status]}
                </span>
              </td>
              <td className="px-5 py-3.5 text-ink">Rs. {emp.salary?.toLocaleString()}</td>
              <td className="px-5 py-3.5">
                <div className="flex items-center justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                  <button
                    onClick={() => onEdit(emp)}
                    className="p-2 text-slate hover:text-teal-dark hover:bg-teal-light rounded-md transition-colors"
                    aria-label="Edit employee"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => onDelete(emp)}
                    className="p-2 text-slate hover:text-coral hover:bg-coral-light rounded-md transition-colors"
                    aria-label="Delete employee"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
