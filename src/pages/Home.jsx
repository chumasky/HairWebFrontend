import ServicesGallery from "../components/ServicesGallery";
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-pink-50 to-white">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Elevate Your Beauty.
          <span className="block text-pink-600">Transform Your Look.</span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Experience luxury hair styling, flawless braids, and professional beauty services
          designed to make you feel confident and empowered.
        </p>

        <div className="mt-10 flex justify-center gap-6">
          <a
            href="/create-booking"
            className="px-8 py-4 bg-pink-600 text-white rounded-xl text-lg font-semibold hover:bg-pink-700 transition shadow-lg"
          >
            Book Appointment
          </a>

          <a
            href="/services"
            className="px-8 py-4 bg-white border border-gray-300 rounded-xl text-lg font-semibold hover:bg-gray-100 transition"
          >
            View Services
          </a>
        </div>
      </section>

      {/* Highlight Section */}
      <ServicesGallery />

      {/* Call to Action */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="bg-pink-600 text-white rounded-3xl py-16 px-6 shadow-xl">
          <h2 className="text-4xl font-bold mb-4">Ready for Your New Look?</h2>
          <p className="text-lg text-pink-100 mb-8 max-w-xl mx-auto">
            Book your appointment today and let us bring out the best version of you.
          </p>
          <a href="/create-booking"
            className="px-10 py-4 bg-white text-pink-600 rounded-xl text-lg font-semibold hover:bg-pink-50 transition"
          >
            Book Now
          </a>
        </div>
      </section>

    </div>
  );
}
