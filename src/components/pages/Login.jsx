import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom"; // Removed unused Links
import { MdLockOutline, MdEmail, MdArrowBack } from "react-icons/md";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { handleLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect back to the page they tried to access, or dashboard
  const from = location.state?.from?.pathname || "/admin/dashboard";

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await handleLogin(email, password);
      toast.success("Login Successful!");
      navigate(from, { replace: true });
    } catch (err) {
      const message = err?.response?.data?.message || "Authentication Failed";
      toast.error(message);
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white shadow-2xl overflow-hidden border border-gray-200">
        {/* Header Section */}
        <div className="bg-green-700 p-8 text-center text-white">
          <Link to="/" className="inline-block mb-2">
            <h1 className="text-2xl font-black tracking-tighter uppercase">
              Bihar Anjuman
            </h1>
          </Link>
          <p className="text-green-100 text-xs font-bold uppercase tracking-[0.2em]">
            Administrator Portal
          </p>
        </div>

        <div className="p-8">
          {error && (
            <div className="mb-6 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-xs font-bold uppercase">
              {error}
            </div>
          )}

          <form onSubmit={onSubmit} className="space-y-5">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                Email Address
              </label>
              <div className="relative">
                <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                  placeholder="admin@biharanjuman.org"
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 focus:border-green-600 outline-none transition disabled:bg-gray-50 font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                Password
              </label>
              <div className="relative">
                <MdLockOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isLoading}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 focus:border-green-600 outline-none transition disabled:bg-gray-50"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-700 hover:bg-green-800 text-white font-black uppercase tracking-widest py-4 transition-all transform active:scale-[0.98] shadow-lg disabled:opacity-70 disabled:cursor-not-allowed text-xs"
            >
              {isLoading ? "Authenticating..." : "Sign In to Dashboard"}
            </button>
          </form>

          {/* Back to Home Button */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-center">
            <Link
              to="/"
              className="group flex items-center gap-2 text-gray-400 hover:text-green-700 transition-colors"
            >
              <MdArrowBack className="text-lg group-hover:-translate-x-1 transition-transform" />
              <span className="text-[10px] font-black uppercase tracking-widest">
                Back to Home
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
