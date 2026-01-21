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

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchServices = async () => {
      try {
        const res = await api.get("/services");
        setServices(res.data);
      } catch (err) {
        alert("Failed to load services");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [user, navigate]);

  const submitToken = async (data) => {
    try {
      await api.post("/tokens", {
        serviceId: selectedService._id,
        ...data,
      });

      alert("Token requested successfully");
      setSelectedService(null);
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to request token"
      );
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
      <h2 className="text-3xl font-bold mb-8 text-center">
        Available Services
      </h2>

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
