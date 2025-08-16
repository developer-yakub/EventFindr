"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";

const ProductSlider = () => {
  const products = [
    { id: 1, name: "Event A", image: "/playground1.jpg" },
    { id: 2, name: "Event B", image: "/playground2.jpg" },
    { id: 3, name: "Event C", image: "/playground3.jpg" },
    { id: 4, name: "Event D", image: "/playground4.jpg" },
    { id: 5, name: "Event E", image: "/playground5.jpg" },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* Header with Title + See All + Navigation Arrows */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Featured Convention Halls</h2>
        <div className="flex items-center gap-4">
          {/* See All button */}
          <button className="text-blue-600 font-medium hover:underline">
            See All
          </button>

          {/* Arrows */}
          <div className="flex gap-2">
            <button className="Convention-prev bg-gray-200 p-2 rounded-full hover:bg-gray-300">
              <ChevronLeft size={18} />
            </button>
            <button className="Convention-next bg-gray-200 p-2 rounded-full hover:bg-gray-300">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Swiper Slider */}
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation={{ nextEl: ".Convention-next", prevEl: ".Convention-prev" }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        speed={800} // smooth transition speed
        breakpoints={{
          640: { slidesPerView: 1 },
          1024: { slidesPerView: 2 },
          1280: { slidesPerView: 3 },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <div className="border rounded-lg shadow-md overflow-hidden flex flex-col transition-all duration-700">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-grow justify-between">
                <h3 className="font-semibold text-lg">{product.name}</h3>
                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Book Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProductSlider;
