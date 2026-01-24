import { useEffect, useState } from "react";
import api from "../services/api";
import ServiceCard from "../components/ServiceCard";
import TokenFormModal from "../components/TokenFormModal";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [loading, setLoading] = useState(true);

  const [userLocation, setUserLocation] = useState(null);
  const [selectedType, setSelectedType] = useState("");
  const [sortOrder, setSortOrder] = useState("nearest");


  // 🔹 Get user location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        alert("Please allow location access");
      }
    );
  }, []);

  // 🔹 Fetch services
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (!userLocation) return;

    const fetchServices = async () => {
      try {
        setLoading(true);
        const res = await api.get("/services/nearby", {
          params: {
            lat: userLocation.lat,
            lng: userLocation.lng,
            type: selectedType || undefined,
            sort: sortOrder,
          },
        });
        setServices(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load services");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [user, navigate, userLocation, selectedType, sortOrder]);

  const submitToken = async (data) => {
    try {
      await api.post("/tokens", {
        serviceId: selectedService._id,
        ...data,
      });

      alert("Token requested successfully");
      setSelectedService(null);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to request token");
    }
  };

  if (loading) {
    return (
      <p className="p-6 text-center text-gray-500">
        Loading services...
      </p>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Available Services
      </h2>

      {/* FILTERS */}
      <div className="flex gap-4 mb-8 justify-center">
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="border px-4 py-2 rounded"
        >
          <option value="">All Services</option>
          <option value="bank">Bank</option>
          <option value="hospital">Hospital</option>
          <option value="government">Government</option>
          <option value="hotel">Hotel</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border px-4 py-2 rounded"
        >
          <option value="nearest">Nearest</option>
          <option value="farthest">Farthest</option>
        </select>
      </div>

      {/* SERVICES */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard
            key={service._id}
            service={service}
            onApply={() => setSelectedService(service)}
          />
        ))}
      </div>

      {selectedService && (
        <TokenFormModal
          service={selectedService}
          onSubmit={submitToken}
          onClose={() => setSelectedService(null)}
        />
      )}
    </div>
  );
};

export default Services;
