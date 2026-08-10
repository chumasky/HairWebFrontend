import { useEffect, useState } from "react";

export default function BookingsAdmin() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetch("https://hairwebsite-r0nn.onrender.com/api/bookings")
      .then(res => res.json())
      .then(data => setBookings(data))
      .catch(err => console.error("Error loading bookings:", err));
  }, []);

  function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;

    fetch(`https://hairwebsite-r0nn.onrender.com/api/bookings/${id}`, {
      method: "DELETE"
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to delete booking");
        // remove from state so UI updates immediately
        setBookings(bookings.filter(b => b.id !== id));
      })
      .catch(err => console.error("Error deleting booking:", err));
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6 text-pink-700">Manage Bookings</h1>

      {bookings.length === 0 ? (
        <p className="text-gray-600">No bookings found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-pink-200 rounded-lg shadow-lg bg-white">
            <thead className="bg-pink-100">
              <tr>
                <th className="px-4 py-2 border">ID</th>
                <th className="px-4 py-2 border">Customer Name</th>
                <th className="px-4 py-2 border">Email</th>
                <th className="px-4 py-2 border">Phone</th>
                <th className="px-4 py-2 border">Service</th>
                <th className="px-4 py-2 border">Date</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.id} className="hover:bg-pink-50">
                  <td className="px-4 py-2 border">{b.id}</td>
                  <td className="px-4 py-2 border">{b.customerName}</td>
                  <td className="px-4 py-2 border">{b.customerEmail}</td>
                  <td className="px-4 py-2 border">{b.customerPhone}</td>
                  <td className="px-4 py-2 border">
                    {b.service ? b.service.name : "—"}
                  </td>
                  <td className="px-4 py-2 border">
                    {new Date(b.date).toLocaleString()}
                  </td>
                  <td className="px-4 py-2 border text-center">
                    <button
                      onClick={() => handleDelete(b.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
