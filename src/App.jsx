import Navbar from "./NavBar/NavBar"
import toothImage from "./assets/toothImage.jpg"
import Typewriter from 'typewriter-effect';
import servicesToothImage from "./assets/services.jpg"
import ServicesProvided from "./ServicesProvided/ServicesProvided";
import AboutUs from "./AboutUs/AboutUs";
import AboutDoctor from "./AboutDoctor/AboutDoctor";
import CosmeticServices from "./CosmeticServices/CosmeticServices";
import WhyChoose from "./WhyChoose/WhyChoose";
import Testimonials from "./Testimonials/Testimonials";
import Gallery from "./Gallery/Gallery";
import Contact from "./Contact/Contact";
import { useRef } from "react";

function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const servicesRef = useRef(null);
  const galleryRef = useRef(null);
  const contactRef = useRef(null);

  return (
    <div>
      {/* Hero Section */}
      <div ref={homeRef} className="relative min-h-screen">
        {/* Background Image */}
        <div
          style={{
            backgroundImage: `url(${toothImage})`,
          }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-[3px]"
        >
        </div>

        {/* Navbar on top */}
        <div className="fixed top-0 left-0 w-full z-50">
          <Navbar
            homeRef={homeRef}
            aboutRef={aboutRef}
            servicesRef={servicesRef}
            galleryRef={galleryRef}
            contactRef={contactRef}
          />
        </div>

        {/* Typewriter - Centered */}
        <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-100px)] pt-24">
          <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white text-center px-4">
            <Typewriter
              onInit={(typewriter) => {
                typewriter
                  .typeString('Smiles <span style="color: #3B82F6;">Designed</span>,')
                  .pauseFor(200)
                  .typeString('<br/>')
                  .typeString('Glow <span style="color: #10B981;">Defined</span>')
                  .start();
              }}
              options={{
                autoStart: true,
                delay: 80,
                cursor: "",
                loop: false,
              }}
            />
          </div>
        </div>
      </div>

      {/* About Section */}
      <div ref={aboutRef}>
        <AboutUs />
        <AboutDoctor />
      </div>

      {/* Dental Services Section */}
      <div ref={servicesRef} className="relative min-h-screen pt-24">
        {/* Background Image */}
        <div
          style={{
            backgroundImage: `url(${servicesToothImage})`,
          }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-[3px]"
        >
        </div>
        <ServicesProvided />
      </div>

      {/* Cosmetic Services Section */}
      <CosmeticServices />

      {/* Why Choose Section */}
      <WhyChoose />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Gallery Section */}
      <div ref={galleryRef}>
        <Gallery />
      </div>

      {/* Contact & Footer Section */}
      <div ref={contactRef}>
        <Contact />
      </div>
    </div>
  )
}

export default App