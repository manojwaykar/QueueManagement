import { useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [isRegister, setIsRegister] = useState(false);

  // LOGIN STATE
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // REGISTER STATE
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");

  // LOGIN
  const handleLogin = async () => {
    try {
      const { data } = await api.post("/auth/login", {
        email,
        password,
      });

      login(data);
      navigate("/");
    } catch {
      alert("Invalid email or password");
    }
  };

  // REGISTER
  const handleRegister = async () => {
    if (!name || !phone || !regEmail || !regPassword) {
      return alert("All fields are required");
    }

    try {
      await api.post("/auth/register", {
        name,
        phone,
        email: regEmail,
        password: regPassword,
        role: "user", 
      });

      alert("Account created successfully. Please login.");
      setIsRegister(false);
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          {isRegister ? "Create Account" : "Login to AppointMe"}
        </h2>

        {isRegister ? (
          <>
            <input
              placeholder="Full Name"
              className="input"
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="Phone Number"
              className="input"
              onChange={(e) => setPhone(e.target.value)}
            />

            <input
              placeholder="Email"
              type="email"
              className="input"
              onChange={(e) => setRegEmail(e.target.value)}
            />

            <input
              placeholder="Password"
              type="password"
              className="input"
              onChange={(e) => setRegPassword(e.target.value)}
            />

            <button
              onClick={handleRegister}
              className="btn-primary"
            >
              Create Account
            </button>

            <p className="text-center text-sm mt-4">
              Already have an account?{" "}
              <button
                onClick={() => setIsRegister(false)}
                className="text-indigo-600 font-medium hover:underline"
              >
                Login
              </button>
            </p>
          </>
        ) : (
          <>
            {/* LOGIN FORM */}
            <input
              placeholder="Email"
              type="email"
              className="input"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              placeholder="Password"
              type="password"
              className="input"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={handleLogin}
              className="btn-primary"
            >
              Login
            </button>

            <p className="text-center text-sm mt-4">
              Don’t have an account?{" "}
              <button
                onClick={() => setIsRegister(true)}
                className="text-indigo-600 font-medium hover:underline"
              >
                Create Account
              </button>
            </p>
          </>
        )}

        <p className="text-center text-xs text-gray-500 mt-6">
          Smart Queue & Token Management System
        </p>
      </div>
    </div>
  );
};

export default Login;
