import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function HomeServices() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch("https://hairwebsite-r0nn.onrender.com/api/services")
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(err => console.error("Error loading services:", err));
  }, []);

  // Helper function to format duration
  function formatDuration(minutes) {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;

    if (hrs > 0 && mins > 0) {
      return `${hrs} hr${hrs > 1 ? "s" : ""} ${mins} min${mins > 1 ? "s" : ""}`;
    } else if (hrs > 0) {
      return `${hrs} hr${hrs > 1 ? "s" : ""}`;
    } else {
      return `${mins} min${mins > 1 ? "s" : ""}`;
    }
  }

  return (
    <div className="bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-pink-700 mb-8">
          Our Services
        </h2>

        {services.length === 0 ? (
          <p className="text-center text-gray-600">No services available yet.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(service => (
              <Link
                key={service.id}
                to={`/book/${service.id}`}
                className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition block"
              >
                <h3 className="text-xl font-semibold text-pink-600 mb-2">
                  {service.name} — ${service.price}
                </h3>
                <p className="text-gray-700 mb-3">{service.description}</p>
                <p className="text-gray-900 font-bold">
                  {formatDuration(service.duration)}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
