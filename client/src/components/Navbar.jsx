import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setMenuOpen(false);
  };

  const linkStyle = (path) =>
    `block px-3 py-2 rounded-md text-sm font-medium transition
     ${
       location.pathname === path
         ? "text-indigo-600 bg-indigo-50"
         : "text-gray-600 hover:text-indigo-600 hover:bg-gray-100"
     }`;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="w-full px-4 md:px-6 py-3 flex items-center justify-between">

        {/* LEFT */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/942/942748.png"
            alt="QueueX Logo"
            className="w-8 h-8 md:w-9 md:h-9 object-contain"
          />
          <span className="text-lg md:text-xl font-bold text-indigo-600">
            AppointMe
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-4">
          <Link to="/" className={linkStyle("/")}>Home</Link>

          <button
            onClick={() => {
              if (location.pathname !== "/") {
                navigate("/");
                setTimeout(() => {
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }, 200);
              } else {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:text-indigo-600 hover:bg-gray-100 transition"
          >
            Contact
          </button>

          {user && user.role === "user" && (
            <>
              <Link to="/services" className={linkStyle("/services")}>
                Get Token
              </Link>
              <Link to="/my-tokens" className={linkStyle("/my-tokens")}>
                My Tokens
              </Link>
            </>
          )}

          {user && user.role === "superAdmin" && (
            <Link to="/add-service" className={linkStyle("/add-service")}>
              Add Service
            </Link>
          )}

          {user &&
            (user.role === "serviceAdmin" ||
              user.role === "superAdmin") && (
              <Link to="/admin-tokens" className={linkStyle("/admin-tokens")}>
                Dashboard
              </Link>
            )}

          {!user ? (
            <Link
              to="/login"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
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

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE DROPDOWN */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 space-y-2">
          <Link to="/" onClick={() => setMenuOpen(false)} className={linkStyle("/")}>
            Home
          </Link>

          <button
            onClick={() => {
              setMenuOpen(false);
              if (location.pathname !== "/") {
                navigate("/");
                setTimeout(() => {
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }, 200);
              } else {
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className={linkStyle("")}
          >
            Contact
          </button>

          {user && user.role === "user" && (
            <>
              <Link to="/services" onClick={() => setMenuOpen(false)} className={linkStyle("/services")}>
                Get Token
              </Link>
              <Link to="/my-tokens" onClick={() => setMenuOpen(false)} className={linkStyle("/my-tokens")}>
                My Tokens
              </Link>
            </>
          )}

          {user && user.role === "superAdmin" && (
            <Link to="/add-service" onClick={() => setMenuOpen(false)} className={linkStyle("/add-service")}>
              Add Service
            </Link>
          )}

          {user &&
            (user.role === "serviceAdmin" ||
              user.role === "superAdmin") && (
              <Link to="/admin-tokens" onClick={() => setMenuOpen(false)} className={linkStyle("/admin-tokens")}>
                Dashboard
              </Link>
            )}

          {!user ? (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="block w-full px-4 py-2 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
