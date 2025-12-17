import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const name = localStorage.getItem("user_name");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/dashboard"
          className="text-2xl font-extrabold text-white tracking-wide"
        >
          CRM<span className="text-yellow-300">Pro</span>
        </Link>

        {/* Right section */}
        {token ? (
          <div className="flex items-center gap-4">
            <span className="hidden sm:block text-white text-sm">
              Welcome, <span className="font-semibold">{name || "User"}</span>
            </span>

            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 transition text-white px-4 py-2 rounded-lg text-sm font-medium shadow"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Link
                to="/login"
                className="text-white/90 font-semibold hover:text-white transition hidden sm:inline"
              >
                Login
              </Link>

            <Link
              to="/register"
              className="bg-white text-blue-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition shadow"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
