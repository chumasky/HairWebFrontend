import { useState } from "react";

export default function AddService() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    duration: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch("https://hairwebsite-r0nn.onrender.com/api/services", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        description: form.description,
        price: Number(form.price),
        duration: Number(form.duration)
      })
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to add service");
        return res.json();
      })
      .then(() => {
        alert("Service added successfully");
        window.location.href = "/admin/services";
      })
      .catch(err => console.error(err));
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-16"
      style={{ backgroundColor: "#ffe6f2" }} // light pink background
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg p-8 rounded-xl border border-pink-200 shadow-lg"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.6)", // transparent white
          backdropFilter: "blur(10px)" // glass effect
        }}
      >
        <h3 className="text-3xl font-bold mb-8 text-pink-700 text-center">
          Add New Service
        </h3>

        {/* Name */}
        <div className="mb-6">
          <label className="block mb-2 font-medium text-pink-700">Service Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            maxLength={100}
            className="w-full border border-pink-300 rounded px-4 py-2 focus:ring-2 focus:ring-pink-400"
          />
        </div>

        {/* Description */}
        <div className="mb-6">
          <label className="block mb-2 font-medium text-pink-700">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            maxLength={500}
            className="w-full border border-pink-300 rounded px-4 py-2 h-24 focus:ring-2 focus:ring-pink-400"
          />
        </div>

        {/* Price */}
        <div className="mb-6">
          <label className="block mb-2 font-medium text-pink-700">Price ($)</label>
          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            required
            min={0}
            max={1000}
            className="w-full border border-pink-300 rounded px-4 py-2 focus:ring-2 focus:ring-pink-400"
          />
        </div>

        {/* Duration */}
        <div className="mb-8">
          <label className="block mb-2 font-medium text-pink-700">Duration (minutes)</label>
          <input
            type="number"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            required
            min={0}
            max={480}
            className="w-full border border-pink-300 rounded px-4 py-2 focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 transition"
        >
          Add Service
        </button>
      </form>
    </div>
  );
}
