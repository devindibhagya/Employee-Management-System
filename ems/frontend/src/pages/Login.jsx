import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FolderKanban, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";

const Login = () => {
  const [email, setEmail] = useState("admin@ems.com");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not log in");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-paper">
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-ink text-paper px-14 py-12">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-md bg-teal flex items-center justify-center">
            <FolderKanban size={17} className="text-ink" strokeWidth={2.25} />
          </div>
          <span className="font-display text-lg">Ledger</span>
        </div>
        <div>
          <p className="font-display text-4xl leading-[1.15] max-w-md">
            Every hire, every record, in one place.
          </p>
          <p className="text-white/50 mt-4 max-w-sm text-[15px]">
            Track employees, departments and payroll without digging through spreadsheets.
          </p>
        </div>
        <p className="text-white/30 text-xs">Employee Management System</p>
      </div>

      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-3xl text-ink mb-1.5">Welcome back</h1>
          <p className="text-slate text-sm mb-8">Sign in to your admin account</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="field-label">Email address</label>
              <input
                type="email"
                required
                className="field-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="field-label">Password</label>
              <input
                type="password"
                required
                className="field-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full !py-3 mt-2">
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="text-sm text-slate mt-6">
            Don't have an account?{" "}
            <Link to="/register" className="text-teal-dark font-medium hover:underline">
              Create one
            </Link>
          </p>

          
        </div>
      </div>
    </div>
  );
};

export default Login;
