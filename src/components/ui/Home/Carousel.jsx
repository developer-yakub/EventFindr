"use client";
import React, { useState, useEffect } from "react";

const Carousel = () => {
  const images = [
    { id: 1, src: "https://picsum.photos/id/1018/1000/600/" },
    { id: 2, src: "https://picsum.photos/id/1015/1000/600/" },
    { id: 3, src: "https://picsum.photos/id/1019/1000/600/" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="relative w-full sm:w-[90%] md:w-4/5 lg:w-7xl h-48 sm:h-64 md:h-72 lg:h-80 mt-5 mx-auto rounded-xl overflow-hidden bg-black">
      {/* Images */}
      <div
        className="flex transition-transform duration-500"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((img) => (
          <img
            key={img.id}
            src={img.src}
            alt={`Slide ${img.id}`}
            className="w-full h-48 sm:h-64 md:h-72 lg:h-80 object-cover flex-shrink-0 rounded-xl"
          />
        ))}
      </div>

      {/* Dot Indicators */}
      <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentIndex === index ? "bg-white scale-90" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
