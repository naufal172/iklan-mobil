import React from "react";

const Header = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="bg-white text-red-600 py-6 px-8 flex justify-between items-center fixed w-full z-50 shadow-md">
      <h1
        className="text-3xl md:text-4xl font-bold cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        Isuzu Palembang
      </h1>
      <nav className="space-x-6 text-lg font-medium hidden md:flex">
        <button onClick={() => scrollToSection("features")} className="hover:text-red-800 transition">Features</button>
        <button onClick={() => scrollToSection("about")} className="hover:text-red-800 transition">About</button>
        <button onClick={() => scrollToSection("faq")} className="hover:text-red-800 transition">FAQ</button>
        <button onClick={() => scrollToSection("contact")} className="hover:text-red-800 transition">Contact</button>
      </nav>
    </header>
  );
};

export default Header;
