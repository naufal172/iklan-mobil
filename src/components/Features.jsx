import React from "react";

const Features = () => {
  return (
    <section id="features" className="py-20 px-8 relative z-10 bg-white">
      <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center text-red-600">
        Keunggulan Isuzu
      </h3>

      {/* Container scroll */}
      <div className="flex space-x-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory px-4">
        {/* Card 1 */}
        <div className="min-w-[300px] md:min-w-[400px] bg-gray-100 p-6 rounded-2xl shadow-lg snap-center flex flex-col items-center">
          <img
            src="/images/fitur1.png"
            alt="Mesin Tangguh"
            className="w-full h-56 object-cover rounded-lg mb-4"
          />
          <h4 className="font-semibold text-xl mb-2 text-red-600">Mesin Tangguh</h4>
          <p className="text-center">Dirancang untuk performa maksimal dan daya tahan jangka panjang.</p>
          <a
            href="/pdf/brosur-isuzu.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-green-500 text-white font-semibold py-2 px-4 rounded-full shadow-lg hover:scale-105 hover:bg-green-600 transition transform"
          >
            Download PDF
          </a>
        </div>

        {/* Card 2 */}
        <div className="min-w-[300px] md:min-w-[400px] bg-gray-100 p-6 rounded-2xl shadow-lg snap-center flex flex-col items-center">
          <img
            src="/images/fitur2.png"
            alt="Efisiensi BBM"
            className="w-full h-56 object-cover rounded-lg mb-4"
          />
          <h4 className="font-semibold text-xl mb-2 text-red-600">Efisiensi Bahan Bakar</h4>
          <p className="text-center">Teknologi hemat BBM untuk menunjang produktivitas bisnis Anda.</p>
          <a
            href="/pdf/brosur-isuzu.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-green-500 text-white font-semibold py-2 px-4 rounded-full shadow-lg hover:scale-105 hover:bg-green-600 transition transform"
          >
            Download PDF
          </a>
        </div>

        {/* Card 3 */}
        <div className="min-w-[300px] md:min-w-[400px] bg-gray-100 p-6 rounded-2xl shadow-lg snap-center flex flex-col items-center">
          <img
            src="/images/fitur3.png"
            alt="Desain Modern"
            className="w-full h-56 object-cover rounded-lg mb-4"
          />
          <h4 className="font-semibold text-xl mb-2 text-red-600">Desain Modern</h4>
          <p className="text-center">Elegan, profesional, dan sesuai kebutuhan transportasi masa kini.</p>
          <a
            href="/pdf/brosur-isuzu.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-green-500 text-white font-semibold py-2 px-4 rounded-full shadow-lg hover:scale-105 hover:bg-green-600 transition transform"
          >
            Download PDF
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features;
