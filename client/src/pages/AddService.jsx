import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

const AddService = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    type: "bank",
    address: "",
    latitude: "",
    longitude: "",
    description: "",
    image1: "",
    image2: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    const images = [];
    if (form.image1) images.push(form.image1);
    if (form.image2) images.push(form.image2);

    try {
      await api.post("/services", {
        name: form.name,
        type: form.type,
        address: form.address,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
        images,
        description: form.description,
      });
      alert("Service added successfully");
      navigate("/");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(
        err.response?.data?.message || "Failed to add service"
      );
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center">
        Add New Service
      </h2>

      <form
        onSubmit={submit}
        className="bg-white shadow-md rounded-xl p-6 space-y-4"
      >
        <input
          name="name"
          placeholder="Service Name"
          className="w-full border p-3 rounded"
          onChange={handleChange}
          required
        />

        <select
          name="type"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        >
            <option value="bank">Bank</option>
            <option value="hospital">Hospital</option>
            <option value="hotel">Hotel</option>
            <option value="government">Government Office</option>
        </select>

        <input
          name="address"
          placeholder="Address"
          className="w-full border p-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="latitude"
          placeholder="Latitude"
          type="number"
          step="any"
          className="w-full border p-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="longitude"
          placeholder="Longitude"
          type="number"
          step="any"
          className="w-full border p-3 rounded"
          onChange={handleChange}
          required
        />

        <input
          name="image1"
          placeholder="Image URL 1"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />

        <input
          name="image2"
          placeholder="Image URL 2"
          className="w-full border p-3 rounded"
          onChange={handleChange}
        />


        <textarea
          name="description"
          placeholder="Service Description"
          className="w-full border p-3 rounded"
          rows="4"
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
        >
          Add Service
        </button>
      </form>
    </div>
  );
};

export default AddService;
