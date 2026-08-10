import Dashboard from "./admin/Dashboard.jsx";
import ServicesAdmin from "./admin/ServicesAdmin";
import BookingsAdmin from "./admin/BookingsAdmin";
import AddService from "./admin/AddService";
import ServiceEdit from "./admin/ServiceEdit";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


import Home from "./pages/Home";
import Services from "./pages/Services";
import Bookings from "./pages/Bookings";
import CreateBooking from "./pages/CreateBooking";
import BookingForm from "./pages/CreateBooking";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/services" element={<ServicesAdmin />} />
        <Route path="/admin/bookings" element={<BookingsAdmin />} />
        <Route path="/book/:serviceId" element={<BookingForm />} />
        <Route path="/admin/services/edit/:id" element={<ServiceEdit />} />
        <Route path="/admin/services/add" element={<AddService />} />

        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/create-booking" element={<CreateBooking />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
