import { NavLink } from "react-router-dom";
import { LayoutGrid, Users, Building2, LogOut, FolderKanban } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

const navItems = [
  { to: "/", label: "Overview", icon: LayoutGrid, end: true },
  { to: "/employees", label: "Employees", icon: Users },
  { to: "/departments", label: "Departments", icon: Building2 },
];

const Sidebar = () => {
  const { user, logout } = useAuth();

  const initials = user?.name
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <aside className="w-64 shrink-0 bg-ink text-paper flex flex-col h-screen sticky top-0">
      <div className="px-6 py-7 flex items-center gap-2.5 border-b border-white/10">
        <div className="w-8 h-8 rounded-md bg-teal flex items-center justify-center">
          <FolderKanban size={17} className="text-ink" strokeWidth={2.25} />
        </div>
        <div>
          <p className="font-display text-lg leading-none tracking-tight">Ledger</p>
          <p className="text-[11px] text-white/45 mt-0.5">Employee records</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm transition-colors ${
                isActive
                  ? "bg-white/10 text-paper font-medium"
                  : "text-white/60 hover:bg-white/5 hover:text-white/90"
              }`
            }
          >
            <Icon size={17} strokeWidth={2} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 pb-5 pt-3 border-t border-white/10">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-amber text-ink text-xs font-semibold flex items-center justify-center shrink-0">
            {initials || "AD"}
          </div>
          <div className="min-w-0">
            <p className="text-sm text-paper truncate">{user?.name}</p>
            <p className="text-[11px] text-white/45 capitalize">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="mt-2 w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md text-sm text-white/60 hover:bg-white/5 hover:text-white/90 transition-colors"
        >
          <LogOut size={17} strokeWidth={2} />
          Log out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
