import React from "react";

const FAQ = () => {
  return (
    <section id="faq" className="py-20 px-8 text-center relative z-10 bg-white">
      <h3 className="text-3xl md:text-4xl font-bold mb-8 text-red-600">Pertanyaan Umum</h3>
      <div className="max-w-2xl mx-auto space-y-4 text-left">
        <details className="bg-gray-100 p-4 rounded-xl shadow cursor-pointer">
          <summary className="font-semibold text-lg text-red-600">Bagaimana cara membeli mobil Isuzu?</summary>
          <p className="mt-2 text-gray-700">
            Anda bisa langsung menghubungi kami via WhatsApp atau datang ke dealer Isuzu Palembang untuk proses pembelian.
          </p>
        </details>
        <details className="bg-gray-100 p-4 rounded-xl shadow cursor-pointer">
          <summary className="font-semibold text-lg text-red-600">Apakah ada promo cicilan?</summary>
          <p className="mt-2 text-gray-700">
            Ya, tersedia berbagai pilihan kredit dengan DP ringan dan cicilan terjangkau sesuai kebutuhan Anda.
          </p>
        </details>
        <details className="bg-gray-100 p-4 rounded-xl shadow cursor-pointer">
          <summary className="font-semibold text-lg text-red-600">Bagaimana dengan layanan purna jual?</summary>
          <p className="mt-2 text-gray-700">
            Kami menyediakan servis resmi dengan suku cadang original dan tim teknisi profesional untuk menjaga performa mobil Anda.
          </p>
        </details>
      </div>
    </section>
  );
};

export default FAQ;
