import { useEffect, useState } from "react";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch("https://hairwebsite-r0nn.onrender.com/api/bookings")
      .then(res => res.json())
      .then(data => setBookings(data))
      .catch(err => console.error("Error loading bookings:", err));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h3 className="text-3xl font-bold mb-8">Your Bookings</h3>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-3">Customer</th>
              <th className="py-3">Email</th>
              <th className="py-3">Phone</th>
              <th className="py-3">Service</th>
              <th className="py-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map(b => (
              <tr key={b.id} className="border-b hover:bg-gray-50">
                <td className="py-3">{b.customerName}</td>
                <td className="py-3">{b.customerEmail}</td>
                <td className="py-3">{b.customerPhone}</td>
                <td className="py-3">{b.service?.name || "Unknown"}</td>
                <td className="py-3">{new Date(b.date).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
