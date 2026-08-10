import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [bookingCount, setBookingCount] = useState(0);
  const [serviceCount, setServiceCount] = useState(0);

  useEffect(() => {
    // Fetch bookings count safely
    fetch("https://hairwebsite-r0nn.onrender.com/api/bookings")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch bookings");
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) setBookingCount(data.length);
      })
      .catch(err => console.error("Error fetching bookings:", err));

    // Fetch services count safely
    fetch("https://hairwebsite-r0nn.onrender.com/api/services")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch services");
        return res.json();
      })
      .then(data => {
        if (Array.isArray(data)) setServiceCount(data.length);
      })
      .catch(err => console.error("Error fetching services:", err));
  }, []);

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-pink-600 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-pink-500">
          Admin Panel
        </div>
        <nav className="flex-1 p-4 space-y-3">
          <Link to="/admin/services" className="block px-4 py-2 rounded hover:bg-pink-500 transition">
            Manage Services
          </Link>
          <Link to="/admin/bookings" className="block px-4 py-2 rounded hover:bg-pink-500 transition">
            Manage Bookings
          </Link>
          <Link to="/" className="block px-4 py-2 rounded hover:bg-pink-500 transition">
            Back to Site
          </Link>
        </nav>
        <div className="p-4 border-t border-pink-500 text-sm">
          © {new Date().getFullYear()} Amaya Jenkins
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard Overview</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2 text-pink-600">Total Bookings</h2>
            <p className="text-3xl font-bold">{bookingCount}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2 text-pink-600">Active Services</h2>
            <p className="text-3xl font-bold">{serviceCount}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2 text-pink-600">Revenue ($)</h2>
            <p className="text-3xl font-bold">245,000</p>
          </div>
        </div>
      </main>
    </div>
  );
}