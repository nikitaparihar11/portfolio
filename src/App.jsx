import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Availability from "./components/Availability";
import Skills from "./components/Skills";
import Work from "./components/Work";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Availability />
      <Skills />
      <Work />
      <Certificates />
      <Contact />
      <Footer />
    </>
  );
}