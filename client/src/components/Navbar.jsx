import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkStyle = (path) =>
    `px-3 py-2 rounded-md text-sm font-medium transition
     ${
       location.pathname === path
         ? "text-indigo-600 bg-indigo-50"
         : "text-gray-600 hover:text-indigo-600 hover:bg-gray-100"
     }`;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="w-full px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="https://cdn-icons-png.flaticon.com/512/942/942748.png"
              alt="QueueX Logo"
              className="w-9 h-9 object-contain"
            />
            <span className="text-xl font-bold text-indigo-600 hover:text-indigo-700 transition">
              AppointMe
            </span>
          </Link>

          <Link
            to="/"
            className={linkStyle("/")}
          >
            Home
          </Link>

          <button
            onClick={() => {
              if (location.pathname !== "/") {
                navigate("/");
                setTimeout(() => {
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }, 200);
              } else {
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-100 transition"
          >
            Contact
          </button>

          {user && user.role === "user" && (
            <>
              <Link
                to="/services"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-100 transition"
              >
                Get Token
              </Link>

              <Link
                to="/my-tokens"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-100 transition"
              >
                My Tokens
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center space-x-4">
          {user && user.role === "superAdmin" && (
            <Link
              to="/add-service"
              className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-100 transition"
            >
              Add Service
            </Link>
          )}

          {user &&
            (user.role === "serviceAdmin" ||
              user.role === "superAdmin") && (
              <Link
                to="/admin-tokens"
                className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-100 transition"
              >
                Dashboard
              </Link>
            )}

          {!user ? (
            <Link
              to="/login"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-sm"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>

  );
};

export default Navbar;
