import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

export default function ServicesGallery() {
  const services = [
    {
      name: "Alicia Key Braids",
      description: "Knotless braids, box braids, twists — crafted with precision and care.",
      image: "/images/heart.PNG", 
    },
    {
      name: "Box Braids",
      description: "Natural-looking installs with seamless finishes for any occasion.",
      image: "/images/box.PNG",
    },
    {
      name: "Hair Styling",
      description: "Silk press, curls, ponytails — styles that bring out your confidence.",
      image: "/images/ponytail.PNG",
    },
    {
      name: "Kid Braids",
      description: "Cute and trendy braids for kids — made with love and care.",
      image: "/images/kid.PNG",
    },
    {
      name: "Locs",
      description: "Beautifully maintained locs, from starter locs to mature styles.",
      image: "/images/locs.PNG",
    },
    {
      name: "Male Braids",
      description: "Cute and trendy braids for men — made with love and care.",
      image: "/images/male.PNG",
    },
    {
      name: "Wig Installs",
      description: "Seamless wig installs for a flawless and natural look.",
      image: "/images/wig.PNG",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-center text-pink-700 mb-8">
        Our Works
      </h2>

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {services.map((service, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">
              <img
                src={service.image}
                alt={service.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">
                  {service.name}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
