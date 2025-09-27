import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoSection from "./components/logo";
import Service from "./components/Service";
import About from "./components/About";
import Trusted from "./components/Trusted";
import Family from "./components/Family";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <LogoSection />
      <Service />
      <About />
      <Trusted />
      <Family />
      <FAQ />
      <Footer />
    </>
  );
}
