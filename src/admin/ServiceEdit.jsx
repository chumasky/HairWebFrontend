import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function ServiceEdit() {
  const { id } = useParams(); // get service id from URL
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    duration: ""
  });

  // Load service details
  useEffect(() => {
    fetch(`https://hairwebsite-r0nn.onrender.com/api/services/${id}`)
      .then(res => res.json())
      .then(data => setForm(data))
      .catch(err => console.error("Error loading service:", err));
  }, [id]);

  // Handle form changes
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Save changes
  function handleSubmit(e) {
    e.preventDefault();

    fetch(`https://hairwebsite-r0nn.onrender.com/api/services/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        price: parseFloat(form.price),
        duration: parseInt(form.duration, 10)
      })
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to update service");
        alert("Service updated successfully");
        navigate("/admin/services");
      })
      .catch(err => console.error("Error updating service:", err));
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold text-pink-700 mb-6">Edit Service</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-lg p-6 max-w-lg mx-auto space-y-4"
      >
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Price</label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-1">Duration (mins)</label>
          <input
            type="number"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-pink-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-pink-700 transition"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
