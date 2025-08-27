import React from "react";

const FeatureCard = ({ title, img, desc, pdf }) => (
  <div className="min-w-[250px] md:min-w-[300px] bg-gray-100 p-6 rounded-2xl shadow-lg snap-center flex flex-col items-center">
    <img src={img} alt={title} className="w-full h-56 object-cover rounded-lg mb-4" />
    <h4 className="font-semibold text-xl mb-2 text-red-600">{title}</h4>
    <p className="text-center">{desc}</p>
    <a href={pdf} download className="mt-4 bg-green-500 text-white font-semibold py-2 px-4 rounded-full shadow-lg hover:scale-105 hover:bg-green-600 transition transform">
      Download PDF
    </a>
  </div>
);

const Features = () => {
  const features = [
    { title: "Mesin Tangguh", img: "/images/image.png", desc: "Dirancang untuk performa maksimal.", pdf: "/pdf/brosur.pdf" },
    { title: "Efisiensi BBM", img: "/images/image.png", desc: "Teknologi hemat BBM.", pdf: "/pdf/brosur.pdf" },
    { title: "Desain Modern", img: "/images/image.png", desc: "Elegan dan profesional.", pdf: "/pdf/brosur.pdf" },
    { title: "Fitur 4", img: "/images/image.png", desc: "Deskripsi fitur 4.", pdf: "/pdf/brosur.pdf" },
    { title: "Fitur 5", img: "/images/image.png", desc: "Deskripsi fitur 5.", pdf: "/pdf/brosur.pdf" },
    { title: "Fitur 6", img: "/images/image.png", desc: "Deskripsi fitur 6.", pdf: "/pdf/brosur.pdf" },
  ];

  return (
    <section id="features" className="py-20 px-8 relative z-10 bg-white">
      <h3 className="text-3xl md:text-4xl font-bold mb-12 text-center text-red-600">Keunggulan Isuzu</h3>
      <div className="flex space-x-6 overflow-x-auto snap-x snap-mandatory px-4">
        {features.map((feature, idx) => (
          <FeatureCard key={idx} {...feature} />
        ))}
      </div>
    </section>
  );
};

export default Features;
