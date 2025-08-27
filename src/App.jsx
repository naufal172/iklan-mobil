import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import About from "./components/About";
import FAQ from "./components/Faq";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="font-sans bg-white text-gray-900 min-h-screen">
      <Header />
      <Hero />
      <Features />
      <About />
      <FAQ />
      <Footer />
    </div>
  );
};

export default App;
