import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import appointmentImg from "../assets/appoinment.png";
import tokenImg from "../assets/token.png";
import {
  FaInstagram,
  FaFacebookF,
  FaTwitter,
  FaGlobe,
} from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleGetToken = () => {
    if (!user) {
      navigate("/login");
    } else {
      navigate("/services");
    }
  };

  return (
    <div className="bg-white">

      {/* HERO SECTION */}
      <section className="bg-indigo-600 text-white min-h-[60vh] py-16 md:py-20 flex items-center rounded-3xl mx-4 md:mx-8 lg:mx-12 mt-5">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid gap-12 md:grid-cols-2 items-center">

          {/* LEFT */}
          <div className="text-center md:text-left">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 leading-snug">
              Smart Queue & Token <br /> Management System
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-indigo-100 mb-6">
              Skip long queues at banks, hospitals, and service centers.
              Get your token online and arrive exactly when needed.
            </p>

            {/* BUTTONS COLLAPSE */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <button
                onClick={handleGetToken}
                className="bg-white text-indigo-600 px-6 py-2.5 rounded-lg font-medium hover:bg-gray-100 transition"
              >
                Get Token
              </button>

              {!user && (
                <button
                  onClick={() => navigate("/login")}
                  className="border border-white px-6 py-2.5 rounded-lg font-medium hover:bg-white/10 transition"
                >
                  Login
                </button>
              )}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center md:justify-end">
            <img
              src={appointmentImg}
              alt="Appoint Me Dashboard"
              className="w-full max-w-xs sm:max-w-md md:max-w-lg object-contain"
            />
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-12 text-gray-800">
            How It Works
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="p-6 border rounded-lg">
              <h3 className="text-lg md:text-xl font-semibold mb-2">
                1. Choose a Service
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                Select a bank, hospital, or service center near you.
              </p>
            </div>

            <div className="p-6 border rounded-lg">
              <h3 className="text-lg md:text-xl font-semibold mb-2">
                2. Request Token
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                Book your token online and receive an estimated time.
              </p>
            </div>

            <div className="p-6 border rounded-lg">
              <h3 className="text-lg md:text-xl font-semibold mb-2">
                3. Visit on Time
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                Reach the service counter exactly when it’s your turn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="bg-gray-50 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid gap-12 md:grid-cols-[1fr_2fr] items-center">

          {/* IMAGE HIDDEN ON MOBILE */}
          <div className="hidden md:flex justify-center">
            <img
              src={tokenImg}
              alt="Token"
              className="w-[300px] lg:w-[360px]"
            />
          </div>

          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-5">
              Why Choose AppointMe?
            </h2>

            <p className="text-gray-600 mb-8">
              AppointMe helps you avoid unnecessary waiting by managing
              queues digitally and transparently.
            </p>

            <div className="space-y-5">
              <div>
                <h4 className="font-semibold text-base md:text-lg">
                  Save Valuable Time
                </h4>
                <p className="text-gray-600 text-sm">
                  Book tokens online and arrive only when your turn is near.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-base md:text-lg">
                  Live Queue Updates
                </h4>
                <p className="text-gray-600 text-sm">
                  Track queue position and estimated waiting time in real-time.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-base md:text-lg">
                  Multiple Services
                </h4>
                <p className="text-gray-600 text-sm">
                  Works for banks, hospitals, government offices, and more.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-base md:text-lg">
                  Secure & Reliable
                </h4>
                <p className="text-gray-600 text-sm">
                  Role-based access, secure authentication, and live updates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
            Trusted by Users
          </h2>
          <p className="text-gray-600 text-sm md:text-base">
            AppointMe is used by customers across banks and hospitals
            to manage queues efficiently and save valuable time.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 mt-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid gap-10 sm:grid-cols-2 md:grid-cols-4">

          <div>
            <h3 className="text-xl font-semibold text-white mb-3">
              AppintMe
            </h3>
            <p className="text-sm text-gray-400">
              Smart Queue & Token Management System helping users
              save time and avoid long queues.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-3">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <MdEmail /> support@queuesystem.com
              </li>
              <li className="flex items-center gap-3">
                <MdPhone /> +91 98765 43210
              </li>
              <li className="flex items-center gap-3">
                <MdLocationOn /> Pune, Maharashtra
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
              <li className="hover:text-white cursor-pointer">Help & Support</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-3">
              Follow Us
            </h4>
            <div className="flex items-center gap-4 mt-2">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-gray-300 hover:bg-indigo-600 hover:text-white transition"
                aria-label="Website"
              >
                <FaGlobe className="text-lg" />
              </a>

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-gray-300 hover:bg-pink-600 hover:text-white transition"
                aria-label="Instagram"
              >
                <FaInstagram className="text-lg" />
              </a>

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-gray-300 hover:bg-blue-600 hover:text-white transition"
                aria-label="Facebook"
              >
                <FaFacebookF className="text-lg" />
              </a>

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-gray-300 hover:bg-sky-500 hover:text-white transition"
                aria-label="Twitter"
              >
                <FaTwitter className="text-lg" />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} AppointMe. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default Home;
