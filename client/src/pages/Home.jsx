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
        <section className="bg-indigo-600 text-white min-h-[65vh] py-20 flex items-center rounded-3xl mx-12 mt-5">
          <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-center">

            <div>
              <h1 className="text-3xl md:text-4xl font-semibold mb-4 leading-snug">
                Smart Queue & Token <br /> Management System
              </h1>

              <p className="text-base md:text-lg text-indigo-100 mb-6">
                Skip long queues at banks, hospitals, and service centers.
                Get your token online and arrive exactly when needed.
              </p>

              <div className="flex gap-3">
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

            <div className="flex justify-end items-center">
              <img
                src={appointmentImg}
                alt="Appoint Me Dashboard"
                className="w-full max-w-md md:max-w-lg lg:max-w-xl object-contain"
              />
            </div>

          </div>
        </section>



      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-800">
            How It Works
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-6 border rounded-lg">
              <h3 className="text-xl font-semibold mb-2">
                1. Choose a Service
              </h3>
              <p className="text-gray-600">
                Select a bank, hospital, or service center near you.
              </p>
            </div>

            <div className="p-6 border rounded-lg">
              <h3 className="text-xl font-semibold mb-2">
                2. Request Token
              </h3>
              <p className="text-gray-600">
                Book your token online and receive an estimated time.
              </p>
            </div>

            <div className="p-6 border rounded-lg">
              <h3 className="text-xl font-semibold mb-2">
                3. Visit on Time
              </h3>
              <p className="text-gray-600">
                Reach the service counter exactly when it’s your turn.
              </p>
            </div>
          </div>
        </div>
      </section>

    
        <section className="bg-gray-50 py-24">
          <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-[1fr_2fr] gap-16 items-center">

            <div className="hidden md:flex justify-center">
              <img
                src={tokenImg}
                alt="Appoint Me Dashboard"
                className="w-[360px]"
              />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-5">
                Why Choose AppointMe?
              </h2>

              <p className="text-gray-600 mb-10">
                AppointMe helps you avoid unnecessary waiting by managing
                queues digitally and transparently.
              </p>

              <div className="space-y-6">

                <div className="flex gap-4">
                  <div>
                    <h4 className="font-semibold text-lg">
                      Save Valuable Time
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Book tokens online and arrive only when your turn is near.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div>
                    <h4 className="font-semibold text-lg">
                      Live Queue Updates
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Track queue position and estimated waiting time in real-time.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div>
                    <h4 className="font-semibold text-lg">
                      Multiple Services
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Works for banks, hospitals, government offices, and more.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div>
                    <h4 className="font-semibold text-lg">
                      Secure & Reliable
                    </h4>
                    <p className="text-gray-600 text-sm">
                      Role-based access, secure authentication, and live updates.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>


      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-800">
            Trusted by Users
          </h2>
          <p className="text-gray-600">
            AppointMe is used by customers across banks and hospitals
            to manage queues efficiently and save valuable time.
          </p>
        </div>
      </section>

      <footer id="contact" className="bg-gray-900 text-gray-300 pt-12 pb-6 mt-20">
        <div className="max-w-7xl mx-auto px-6 grid gap-10 md:grid-cols-4">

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
              <li className="flex items-center gap-3 hover:text-white transition">
                <MdEmail className="text-lg" />
                support@queuesystem.com
              </li>

              <li className="flex items-center gap-3 hover:text-white transition">
                <MdPhone className="text-lg" />
                +91 98765 43210
              </li>

              <li className="flex items-center gap-3 hover:text-white transition">
                <MdLocationOn className="text-lg" />
                Pune, Maharashtra, India
              </li>
            </ul>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-white font-medium mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-white cursor-pointer">
                Terms & Conditions
              </li>
              <li className="hover:text-white cursor-pointer">
                Help & Support
              </li>
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h4 className="text-white font-medium mb-3">
              Follow Us
            </h4>

            <div className="flex gap-4 text-lg">
              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition"
                aria-label="Website"
              >
                <FaGlobe />
              </a>

              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-pink-600 transition"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-blue-600 transition"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="p-2 rounded-full bg-gray-800 hover:bg-sky-500 transition"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} AppointMe. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default Home;
