import React from "react";

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between h-screen bg-gradient-to-b from-red-600 to-red-500 px-8 relative z-10 text-white">
      <div className="flex flex-col items-start text-left md:w-1/2 space-y-6 animate-fadeIn">
        <h2 className="text-4xl md:text-6xl font-bold">Isuzu Palembang 2025</h2>
        <p className="text-lg md:text-2xl max-w-md">
          Performa tangguh, efisiensi bahan bakar, dan desain modern untuk kebutuhan bisnis maupun pribadi Anda.
        </p>
        <a
          href="https://wa.me/6281234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-green-500 text-white font-semibold py-3 px-6 rounded-full shadow-lg hover:scale-105 hover:bg-green-600 transition transform flex items-center space-x-2"
        >
          Hubungi via WhatsApp
        </a>
      </div>
      <div className="md:w-1/2 mt-8 md:mt-0 flex justify-center animate-fadeIn">
        <img src="/images/car.png" alt="Isuzu Car" className="w-full max-w-lg rounded-lg shadow-lg" />
      </div>
    </section>
  );
};

export default Hero;
