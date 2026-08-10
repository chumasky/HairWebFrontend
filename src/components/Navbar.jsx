import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-pink-600">
            Hair By Liyah
        </Link>
          <nav className="space-x-6 text-lg">
          <Link className="hover:text-pink-600" to="/">Home</Link>
          <Link className="hover:text-pink-600" to="/services">Services</Link>
          <Link className="hover:text-pink-600" to="/create-booking">Book Now</Link>
        </nav>
      </div>
    </header>
  );
}
