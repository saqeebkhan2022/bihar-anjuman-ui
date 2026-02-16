import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MdLockOutline, MdEmail } from "react-icons/md"; // Added icons for flair
import { toast } from "react-toastify";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    // Mock Authentication Logic
    if (email === "admin@biharanjuman.org" && password === "admin123") {
      setIsLoading(true);
      toast.success("Login Successful! Redirecting...");

      // Set a 2-second interval (2000ms) before navigating
      setTimeout(() => {
        navigate("/admin/dashboard");
      }, 2000);
    } else {
      toast.error("Authentication Failed");
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
        {/* Header Section */}
        <div className="bg-green-700 p-8 text-center text-white">
          <Link to="/" className="inline-block mb-2">
            <h1 className="text-2xl font-black tracking-tighter uppercase">
              Bihar Anjuman
            </h1>
          </Link>
          <p className="text-green-100 text-sm font-medium">
            Administrator Portal Access
          </p>
        </div>

        {/* Form Section */}
        <div className="p-8">
          {error && (
            <div className="mb-6 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <MdEmail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="admin@biharanjuman.org"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <MdLockOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  className="mr-2 rounded border-gray-300 text-green-600 focus:ring-green-500"
                />
                Remember me
              </label>
              <Link
                to="/forgot-password"
                title="Contact System Admin"
                className="text-green-700 font-semibold hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3 rounded-lg transition-all transform active:scale-95 shadow-lg shadow-green-200"
            >
              Sign In to Dashboard
            </button>
          </form>

          {/* Styled Demo Credentials Box */}
          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
            <h4 className="text-[10px] font-black text-yellow-800 uppercase tracking-widest mb-2">
              Demo Credentials
            </h4>
            <div className="text-xs space-y-1 text-yellow-900 font-mono">
              <p>
                <span className="font-bold">Email:</span> admin@biharanjuman.org
              </p>
              <p>
                <span className="font-bold">Pass:</span> admin123
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-100 text-center">
            <Link
              to="/"
              className="text-gray-400 text-sm hover:text-green-700 transition flex items-center justify-center gap-2"
            >
              ← Back to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
