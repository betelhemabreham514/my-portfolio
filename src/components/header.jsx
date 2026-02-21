import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsSticky(scrollY > 50);
      setIsScrolled(scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.style.overflow = "auto";
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/education", label: "Education" },
    { to: "/skills", label: "Skills" },
    { to: "/contact", label: "Contact" },
    { to: "/images", label: "Gallery" },
  ];

  const HamburgerIcon = ({ isOpen }) => (
    <div className="relative w-8 h-8 transform transition-all duration-300">
      <span
        className={`absolute h-1 w-8 bg-text-color rounded-full transition-all duration-300 ${
          isOpen ? "rotate-45 top-4" : "top-2"
        }`}
      ></span>
      <span
        className={`absolute h-1 w-8 bg-text-color rounded-full transition-all duration-300 ${
          isOpen ? "opacity-0" : "top-4"
        }`}
      ></span>
      <span
        className={`absolute h-1 w-8 bg-text-color rounded-full transition-all duration-300 ${
          isOpen ? "-rotate-45 top-4" : "top-6"
        }`}
      ></span>
    </div>
  );

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isSticky
          ? "bg-bg-color/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link
          to="/"
          className={`text-2xl font-bold transition-all duration-300 ${
            isScrolled ? "text-2xl" : "text-3xl"
          }`}
        >
          <span className="text-main-color">B</span>etelhem{" "}
          <span className="text-main-color">A</span>breham
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative px-1 py-2 text-lg font-medium transition-colors duration-300 group ${
                location.pathname === link.to
                  ? "text-main-color"
                  : "text-text-color hover:text-main-color"
              }`}
            >
              {link.label}
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-main-color transition-all duration-300 ${
                  location.pathname === link.to
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                }`}
              ></span>
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden focus:outline-none z-50"
          aria-label="Toggle menu"
        >
          <HamburgerIcon isOpen={isMenuOpen} />
        </button>

        {/* Mobile Menu */}
        <div
          className={`fixed inset-0 bg-bg-color/95 backdrop-blur-md z-40 flex flex-col items-center justify-center transition-all duration-500 ease-in-out ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col items-center space-y-10">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-3xl font-medium transition-colors duration-300 ${
                  location.pathname === link.to
                    ? "text-main-color"
                    : "text-text-color hover:text-main-color"
                }`}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
