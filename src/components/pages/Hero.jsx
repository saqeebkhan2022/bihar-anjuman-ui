import React, { useState, useEffect } from "react";

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200",
      title: "Empowering the Community",
      text: "Bihar Anjuman: Education, Employment, and Empowerment for all.",
    },
    {
      url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200",
      title: "RAHBAR Coaching Centers",
      text: "Providing quality education to the underprivileged across Bihar & Jharkhand.",
    },
    {
      url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200",
      title: "BANEE Scholarships",
      text: "Investing in the future of bright students through financial support.",
    },
  ];

  // Auto-play logic
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(slideInterval);
  }, [slides.length]);

  return (
    <div className="relative h-[450px] md:h-[600px] w-full bg-black overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.url}
            alt={slide.title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-6">
            <h1 className="text-4xl md:text-7xl font-extrabold mb-4 drop-shadow-lg">
              {slide.title}
            </h1>
            <p className="text-lg md:text-2xl max-w-3xl mx-auto mb-8 drop-shadow-md">
              {slide.text}
            </p>
            <div className="flex gap-4">
              <button className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105">
                Our Projects
              </button>
              <button className="bg-yellow-500 hover:bg-yellow-600 text-green-900 px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105">
                Donate Now
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-3 transition-all rounded-full ${
              currentSlide === i ? "w-8 bg-yellow-400" : "w-3 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
