import React from "react";

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center min-h-screen bg-gradient-to-b from-red-600 to-red-500 px-6 md:px-16 text-white gap-y-8 md:gap-x-12">
      
      {/* Text Section */}
      <div className="flex flex-col items-start text-left md:w-5/12 space-y-4 md:space-y-6 animate-fadeIn">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold">
          Isuzu Palembang
        </h2>
        <p className="text-base sm:text-lg md:text-2xl max-w-xs sm:max-w-sm md:max-w-md">
          Butuh mobil impian Anda? Hubungi kami langsung, cepat, dan mudah — tanpa perantara!
        </p>
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-full shadow-lg hover:scale-105 hover:bg-green-600 transition transform flex items-center space-x-2 text-sm sm:text-base md:text-lg"
        >
          Hubungi via WhatsApp
        </a>
      </div>

      {/* Image Section */}
      <div className="md:w-7/12 mt-6 md:mt-0 flex justify-center animate-fadeIn">
        <img
          src="/images/isuzu1.png"
          alt="Isuzu Car"
          className="w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl rounded-lg shadow-lg"
        />
      </div>

    </section>
  );
};

export default Hero;
