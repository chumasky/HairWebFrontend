import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function CreateBooking() {
  const { serviceId } = useParams(); 
  const [success, setSuccess] = useState(false);
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    serviceId: serviceId || "",
    date: "",
  });

  useEffect(() => {
    fetch("https://hairwebsite-r0nn.onrender.com/api/services")
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error("Error loading services:", err));
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const bookingData = {
      customerName: form.customerName,
      customerEmail: form.customerEmail,
      customerPhone: form.customerPhone,
      serviceId: parseInt(form.serviceId, 10),
      date: form.date ? new Date(form.date).toISOString() : null,
    };

    fetch("https://hairwebsite-r0nn.onrender.com/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookingData),
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to create booking");
        return res.json();
      })
      .then(() => {
        alert("Booking created successfully");
        window.location.href = "/services";
      })
      .catch(err => console.error("Error submitting booking:", err));
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16" style={{ backgroundColor: "#ffe6f2" }}>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg p-8 rounded-xl border border-pink-200 shadow-lg bg-white/60 backdrop-blur"
      >
        <h3 className="text-3xl font-bold mb-8 text-pink-700 text-center">
          Create Booking
        </h3>

        {/* Customer Name */}
        <div className="mb-6">
          <label className="block mb-2 font-medium text-pink-700">Customer Name</label>
          <input
            type="text"
            name="customerName"
            value={form.customerName}
            onChange={handleChange}
            required
            className="w-full border border-pink-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        {/* Email */}
        <div className="mb-6">
          <label className="block mb-2 font-medium text-pink-700">Email</label>
          <input
            type="email"
            name="customerEmail"
            value={form.customerEmail}
            onChange={handleChange}
            required
            className="w-full border border-pink-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        {/* Phone */}
        <div className="mb-6">
          <label className="block mb-2 font-medium text-pink-700">Phone</label>
          <input
            type="text"
            name="customerPhone"
            value={form.customerPhone}
            onChange={handleChange}
            required
            className="w-full border border-pink-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        {/* Service */}
        <div className="mb-6">
          <label className="block mb-2 font-medium text-pink-700">Service</label>
          <select
            name="serviceId"
            value={form.serviceId}
            onChange={handleChange}
            required
            disabled={!!serviceId} // 👈 disable if pre-selected
            className="w-full border border-pink-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            <option value="">Select a service</option>
            {services.map(s => (
              <option key={s.id} value={s.id}>
                {s.name} — {s.description}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="mb-8">
          <label className="block mb-2 font-medium text-pink-700">Date</label>
          <input
            type="datetime-local"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="w-full border border-pink-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-pink-600 text-white py-3 rounded-lg font-semibold hover:bg-pink-700 transition"
        >
          Submit Booking
        </button>
      </form>
    </div>
  );
}
