import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Services from "./pages/Services";
import MyTokens from "./pages/MyTokens";
import AdminTokens from "./pages/AdminTokens";
import { useAuth } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import AddService from "./pages/AddService";


const App = () => {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* USER ROUTES */}
        {user && user.role === "user" && (
          <>
            <Route path="/services" element={<Services />} />
            <Route path="/my-tokens" element={<MyTokens />} />
          </>
        )}

        {/* ADMIN ROUTES */}
        {user &&
          (user.role === "serviceAdmin" ||
            user.role === "superAdmin") && (
              <>
                <Route path="/admin-tokens" element={<AdminTokens />}/>
                <Route path="/add-service" element={<AddService />} />
              </>
          )}

        {/* FALLBACK */}
        <Route
          path="*"
          element={<Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
