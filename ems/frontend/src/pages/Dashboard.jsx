import { useEffect, useState } from "react";
import { Users, UserCheck, Building2, Wallet } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import Navbar from "../components/Navbar.jsx";
import StatCard from "../components/StatCard.jsx";
import api from "../api/axios.js";

const monthName = (m) => ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/employees/stats/summary").then(({ data }) => setStats(data));
  }, []);

  if (!stats) {
    return (
      <div className="flex-1">
        <Navbar title="Overview" subtitle="A snapshot of your organization" />
        <div className="p-8 text-slate text-sm">Loading dashboard...</div>
      </div>
    );
  }

  const hiresData = stats.recentHires.map((h) => ({
    month: `${monthName(h._id.month)}`,
    hires: h.count,
  }));

  const genderData = stats.genderBreakdown.map((g) => ({
    name: g._id === "male" ? "Male" : g._id === "female" ? "Female" : "Other",
    value: g.count,
  }));
  const GENDER_COLORS = ["#2A9D8F", "#E9C46A", "#8891A3"];

  return (
    <div className="flex-1">
      <Navbar title="Overview" subtitle="A snapshot of your organization, updated in real time" />

      <div className="p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Total employees" value={stats.totalEmployees} icon={Users} tint="teal" />
          <StatCard label="Active" value={stats.activeEmployees} icon={UserCheck} tint="amber" />
          <StatCard label="Departments" value={stats.totalDepartments} icon={Building2} tint="slate" />
          <StatCard
            label="Monthly payroll"
            value={`Rs. ${stats.monthlyPayroll.toLocaleString()}`}
            icon={Wallet}
            tint="coral"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 border border-line rounded-lg p-6 bg-white">
            <p className="font-display text-lg text-ink mb-1">Employees by department</p>
            <p className="text-sm text-slate mb-6">Headcount distribution across teams</p>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={stats.departmentBreakdown} barSize={36}>
                <CartesianGrid vertical={false} stroke="#E4E1D7" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#4A5568" }} axisLine={{ stroke: "#E4E1D7" }} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#4A5568" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: "1px solid #E4E1D7", fontSize: 13 }}
                  cursor={{ fill: "#F1EFE8" }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {stats.departmentBreakdown.map((entry, index) => (
                    <Cell key={index} fill={entry.color || "#2A9D8F"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="border border-line rounded-lg p-6 bg-white">
            <p className="font-display text-lg text-ink mb-1">Gender split</p>
            <p className="text-sm text-slate mb-6">Across all active records</p>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={genderData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
                  {genderData.map((entry, index) => (
                    <Cell key={index} fill={GENDER_COLORS[index % GENDER_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E4E1D7", fontSize: 13 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-3 justify-center mt-2">
              {genderData.map((g, i) => (
                <div key={g.name} className="flex items-center gap-1.5 text-xs text-slate">
                  <span className="w-2 h-2 rounded-full" style={{ background: GENDER_COLORS[i % GENDER_COLORS.length] }} />
                  {g.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-line rounded-lg p-6 bg-white">
          <p className="font-display text-lg text-ink mb-1">Hiring trend</p>
          <p className="text-sm text-slate mb-6">New joiners over the last 6 months</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={hiresData}>
              <CartesianGrid vertical={false} stroke="#E4E1D7" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#4A5568" }} axisLine={{ stroke: "#E4E1D7" }} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#4A5568" }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E4E1D7", fontSize: 13 }} />
              <Line type="monotone" dataKey="hires" stroke="#2A9D8F" strokeWidth={2.5} dot={{ r: 4, fill: "#2A9D8F" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
