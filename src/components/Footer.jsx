import React from "react";

const Footer = () => {
  return (
    <footer className="bg-red-600 text-white py-8 px-8 relative z-10">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between space-y-4 md:space-y-0">
        {/* Alamat */}
        <div className="flex items-start space-x-3">
          <img
            src="/images/b.png"
            alt="Maps"
            className="w-8 h-8 mt-1"
          />
          <div>
            <p className="font-semibold">Showroom Isuzu Palembang</p>
            <p>Jl. Jenderal Sudirman No.123, Palembang, Sumatera Selatan</p>
          </div>
        </div>

        {/* Kontak */}
        <div className="flex flex-col space-y-2 md:items-end">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 hover:underline"
          >
            <img src="/images/whatsapp.png" alt="WhatsApp" className="w-6 h-6" />
            <span>+62 812-3456-7890</span>
          </a>
          <a href="mailto:info@isuzupalembang.com" className="hover:underline">
            info@isuzupalembang.com
          </a>
        </div>
      </div>

      {/* Copyright */}
      <p className="text-center mt-6">&copy; 2025 Isuzu Palembang. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
