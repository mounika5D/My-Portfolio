import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link as ScrollLink } from "react-scroll";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  const links = [
    { name: "Home", to: "hero" },
    { name: "About", to: "about" },
    { name: "Education", to: "education" },
    { name: "Skills", to: "skills" },
    { name: "Projects", to: "projects" },
    { name: "Certifications", to: "certifications" },
    { name: "Achievements", to: "Achievements" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav className="w-full px-5 sm:px-10 py-5 shadow-xl fixed top-0 z-10 bg-gradient-to-r from-black via-blue-900 to-black backdrop-blur-md">
      <div className="flex items-center justify-between w-full">
        {/* Logo */}
        <div className="text-2xl font-bold text-white cursor-pointer">Portfolio</div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-5 font-medium text-white">
          {links.map((link) => (
            <li key={link.name}>
              <ScrollLink
                to={link.to}
                smooth={true}
                duration={600}
                offset={-70}
                className="hover:text-blue-400 cursor-pointer"
              >
                {link.name}
              </ScrollLink>
            </li>
          ))}
        </ul>

        {/* Hamburger Menu */}
        <div className="lg:hidden text-white text-2xl cursor-pointer" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden mt-4 bg-black/80 text-white rounded-lg p-5">
          <ul className="flex flex-col gap-4 text-center font-medium">
            {links.map((link) => (
              <li key={link.name} onClick={() => setIsOpen(false)}>
                <ScrollLink
                  to={link.to}
                  smooth={true}
                  duration={600}
                  offset={-70}
                  className="hover:text-blue-400 cursor-pointer"
                >
                  {link.name}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
