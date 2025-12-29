import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from "../assets/logo 1.png";

export default function Navbar({ homeRef, aboutRef, servicesRef, galleryRef, contactRef }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
    setIsMenuOpen(false); // Close mobile menu after clicking
  };

  // Create a mapping of menu items to their refs
  const menuItems = [
    { name: "Home", ref: homeRef },
    { name: "About Us", ref: aboutRef },
    { name: "Services", ref: servicesRef },
    { name: "Gallery", ref: galleryRef },
    { name: "Contact", ref: contactRef },
  ];

  return (
    <div className="fixed top-4 left-0 w-full z-50 px-4 sm:px-6 lg:px-8">
      <nav className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-lg sm:text-xl font-bold text-gray-800">
            <img
              src={logo}
              alt="Logo"
              className="h-[30px] w-[30px]"
            />
          </div>

          {/* Desktop Links */}
          <div className="hidden lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => item.ref && scrollToSection(item.ref)}
                className="text-gray-800 font-medium hover:text-blue-600 transition-colors"
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 hover:bg-gray-100 rounded-full"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  if (item.ref) scrollToSection(item.ref);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left py-2 text-gray-800 hover:text-blue-600"
              >
                {item.name}
              </button>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
}