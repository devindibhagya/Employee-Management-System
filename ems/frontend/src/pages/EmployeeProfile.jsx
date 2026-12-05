import { Mail, Phone, MapPin, Calendar, Building2, Wallet } from "lucide-react";

const initials = (first, last) => `${first?.[0] || ""}${last?.[0] || ""}`.toUpperCase();

const Row = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 py-3 border-b border-line last:border-0">
    <Icon size={16} className="text-slate mt-0.5 shrink-0" />
    <div>
      <p className="text-xs text-slate">{label}</p>
      <p className="text-sm text-ink mt-0.5">{value}</p>
    </div>
  </div>
);

const EmployeeProfile = ({ employee }) => {
  return (
    <div>
      <div className="flex items-center gap-4 pb-5 mb-1">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-lg font-semibold text-white shrink-0"
          style={{ backgroundColor: employee.avatarColor || "#2A9D8F" }}
        >
          {initials(employee.firstName, employee.lastName)}
        </div>
        <div>
          <p className="font-display text-xl text-ink">{employee.firstName} {employee.lastName}</p>
          <p className="text-slate text-sm">{employee.designation}</p>
        </div>
      </div>

      <div>
        <Row icon={Mail} label="Email" value={employee.email} />
        <Row icon={Phone} label="Phone" value={employee.phone || "Not provided"} />
        <Row icon={Building2} label="Department" value={employee.department?.name || "—"} />
        <Row icon={Wallet} label="Salary" value={`Rs. ${employee.salary?.toLocaleString()} / month`} />
        <Row
          icon={Calendar}
          label="Date of joining"
          value={new Date(employee.dateOfJoining).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        />
        <Row icon={MapPin} label="Address" value={employee.address || "Not provided"} />
      </div>
    </div>
  );
};

export default EmployeeProfile;
