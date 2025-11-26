import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../services/auth";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
    role: "JOBSEEKER",
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await registerUser({
        email: form.email,
        password: form.password,
        firstName: form.firstName,
        lastName: form.lastName,
        role: form.role,
      });
      navigate("/auth/login");
    } catch (err: any) {
      setError(err.message || "Registration failed");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-yellow-100 via-white to-purple-50 px-2 py-8">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden">
        {/* Illustration Panel */}
        <div className="bg-gradient-to-b from-yellow-50 via-white to-purple-50 md:w-1/2 flex flex-col justify-center items-center py-8 px-6 relative">
          <svg width="180" height="180" className="absolute top-2 right-2 opacity-20" viewBox="0 0 100 100">
            <rect x="10" y="10" width="80" height="80" rx="26" fill="#f6cd70" />
          </svg>
          <img
            src="https://img.freepik.com/free-vector/sign-up-concept-illustration_114360-7865.jpg?w=400"
            alt="register graphic"
            className="w-48 h-48 object-contain z-10"
            loading="lazy"
          />
          <div className="mt-6 font-bold text-xl text-indigo-800 z-10">Let’s get started!</div>
          <div className="text-sm text-gray-500 text-center z-10">Sign up with Jobhook to discover top roles and get hired faster.</div>
        </div>
        {/* Register Form */}
        <div className="flex-1 py-10 px-7 md:px-12">
          <div className="mb-8 text-center">
            <span className="text-xl font-extrabold text-yellow-400 tracking-wide">Jobhook</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-1">Register</h2>
            <div className="text-gray-400 font-medium text-sm mb-4">Create your free account</div>
          </div>
          {error && (
            <p role="alert" className="mb-5 text-sm font-medium text-red-600 bg-red-100 p-2 rounded select-text">
              {error}
            </p>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block mb-1 font-semibold text-gray-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                autoComplete="email"
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm placeholder-gray-400 focus:border-yellow-400 focus:ring-yellow-300 focus:outline-none focus:ring-1 transition"
              />
            </div>
            <div>
              <label htmlFor="password" className="block mb-1 font-semibold text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="new-password"
                  required
                  className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm placeholder-gray-400 focus:border-yellow-400 focus:ring-yellow-300 focus:outline-none focus:ring-1 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-2 text-yellow-400 hover:text-yellow-600 focus:outline-none"
                  tabIndex={-1}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="confirmPassword" className="block mb-1 font-semibold text-gray-700">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  required
                  className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm placeholder-gray-400 focus:border-yellow-400 focus:ring-yellow-300 focus:outline-none focus:ring-1 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  className="absolute right-3 top-2 text-yellow-400 hover:text-yellow-600 focus:outline-none"
                  tabIndex={-1}
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? "🙈" : "👁️"}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="firstName" className="block mb-1 font-semibold text-gray-700">
                First Name
              </label>
              <input
                id="firstName"
                name="firstName"
                type="text"
                value={form.firstName}
                onChange={handleChange}
                placeholder="Your first name"
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm placeholder-gray-400 focus:border-yellow-400 focus:ring-yellow-300 focus:outline-none focus:ring-1 transition"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block mb-1 font-semibold text-gray-700">
                Last Name
              </label>
              <input
                id="lastName"
                name="lastName"
                type="text"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Your last name"
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm placeholder-gray-400 focus:border-yellow-400 focus:ring-yellow-300 focus:outline-none focus:ring-1 transition"
              />
            </div>
            <div>
              <label htmlFor="role" className="block mb-1 font-semibold text-gray-700">
                Role
              </label>
              <select
                id="role"
                name="role"
                value={form.role}
                onChange={handleChange}
                required
                className="w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-yellow-400 focus:ring-yellow-300 focus:outline-none focus:ring-1 transition"
              >
                <option value="JOBSEEKER">Jobseeker</option>
                <option value="EMPLOYER">Employer</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg shadow-md hover:bg-yellow-500 hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>
          <div className="mt-6 text-gray-400 text-xs text-center">
            Already have an account?{" "}
            <a href="/auth/login" className="text-yellow-500 hover:underline font-bold">Login here</a>
          </div>
        </div>
      </div>
    </div>
  );
}
