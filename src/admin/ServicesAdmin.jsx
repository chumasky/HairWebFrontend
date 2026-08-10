import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ServicesAdmin() {
  const [services, setServices] = useState([]);
  const navigate = useNavigate();

  // Load all services
  useEffect(() => {
    fetch("https://hairwebsite-r0nn.onrender.com/api/services")
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error("Error loading services:", err));
  }, []);

  // Delete service
  function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this service?")) return;

    fetch(`https://hairwebsite-r0nn.onrender.com/api/services/${id}`, {
      method: "DELETE",
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to delete service");
        setServices(prev => prev.filter(s => s.id !== id));
      })
      .catch(err => console.error(err));
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-pink-700">
          Manage Services
        </h1>

        <button
          onClick={() => navigate("/admin/services/add")}
          className="bg-pink-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-pink-700 transition"
        >
          + Add Service
        </button>
      </div>

      <div className="bg-white shadow-md rounded-lg p-6 max-w-4xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">All Services</h2>

        {services.length === 0 ? (
          <p className="text-gray-600 text-center">No services found.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-pink-100 text-pink-700">
                <th className="border p-3 text-left">Name</th>
                <th className="border p-3 text-left">Description</th>
                <th className="border p-3 text-left">Price</th>
                <th className="border p-3 text-left">Duration</th>
                <th className="border p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {services.map(service => (
                <tr key={service.id} className="hover:bg-pink-50">
                  <td className="border p-3">{service.name}</td>
                  <td className="border p-3">{service.description}</td>
                  <td className="border p-3">${service.price}</td>
                  <td className="border p-3">{service.duration} mins</td>

                  <td className="border p-3 text-center">
                    <button
                      className="bg-yellow-500 text-white px-3 py-1 rounded mr-2 hover:bg-yellow-600"
                      onClick={() => navigate(`/admin/services/edit/${service.id}`)}
                    >
                      Edit
                    </button>

                    <button
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                      onClick={() => handleDelete(service.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
