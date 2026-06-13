import { useState } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';
import { Link } from 'react-router-dom';
export default function BusTravelNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div>
      {/* Top Header */}
      <div className="bg-primary py-1">
        <div className="max-w-7xl  mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            {/* Gallery Info */}
            <div className="flex items-center gap-6  text-white">
              <ScrollLink to={"tel:+91-9202456705"} className="flex items-center gap-2 transition-colors">
                <Phone size={16} />
                <span className="hidden sm:inline font-medium">+91-9202456705</span>
              </ScrollLink>
              <ScrollLink to={"mailto:info@bhawanitravels.com"} className="flex items-center gap-2 transition-colors">
                <Mail size={16} />
                <span className="hidden sm:inline font-medium">info@bhawanitravels.com</span>
              </ScrollLink>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-2">
              <ScrollLink 
                to={"#"} 
                className="w-8 h-8 bg-primary hover:bg-primary text-white rounded-full flex items-center justify-center transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </ScrollLink>
              <ScrollLink 
                to={"#"} 
                className="w-8 h-8 bg-primary hover:bg-primary text-white rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </ScrollLink>
              <ScrollLink 
                to={"#"} 
                className="w-8 h-8 bg-primary hover:bg-primary text-white rounded-full flex items-center justify-center transition-colors"
                aria-label="ScrollLinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </ScrollLink>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className='flex items-center'>
             <img src="/logo.jpg" alt="Bhawani Travels Logo" class="h-14 mr-2"/>

  <img src="/logo2.png" 
       alt="Bhawani Travels Text Logo" 
       class="h-6"/>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <ScrollLink to={"/"} className="text-gray-700 hover:text-yellow-500 font-medium transition-colors relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-500 transition-all group-hover:w-full"></span>
              </ScrollLink>
              
              <ScrollLink  smooth={true} 
  duration={500}
  offset={-80} to="Features-section" className="text-gray-700 cursor-pointer hover:text-yellow-500 font-medium transition-colors relative group">
                Features
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-500 transition-all group-hover:w-full"></span>
              </ScrollLink>
             <ScrollLink 
  to="about-section" 
  smooth={true} 
  duration={500}
  offset={-80} // adjust if navbar height covers content
  className="cursor-pointer text-gray-700 hover:text-yellow-500 font-medium transition-colors relative group"
>
  About Us
  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-500 transition-all group-hover:w-full"></span>
</ScrollLink>
              <ScrollLink smooth={true} 
  duration={500}
  offset={-80} to="Gallery-section" className="text-gray-700 cursor-pointer hover:text-yellow-500 font-medium transition-colors relative group">
                Gallery
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-500 transition-all group-hover:w-full"></span>
              </ScrollLink>
              {/* <Link  
                to={"/admin/login"}
                className="bg-secondary cursor-pointer hover:bg-secondary text-white hover-switch px-6 py-2 rounded-full font-semibold shadow-lg transition-all"
              >
                Admin Login
              </Link> */}
            </div>

            {/* Hamburger Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-lg text-primary hover:bg-yellow-50 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div 
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? 'max-h-96' : 'max-h-0'
          }`}
        >
          <div className="px-4 pt-2 pb-4 space-y-2 bg-white border-t border-gray-100">
            <ScrollLink 
              to={"/"} 
              
              onClick={closeMenu}
              className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-yellow-50 hover:text-yellow-500 font-medium transition-colors"
            >
              Home
            </ScrollLink>
            
            <ScrollLink 
            smooth={true} 
  duration={500}
  offset={-80}
              to="Features-section"
              onClick={closeMenu}
              className="block px-4 py-3 cursor-pointer rounded-lg text-gray-700 hover:bg-yellow-50 hover:text-yellow-500 font-medium transition-colors"
            >
              Features
            </ScrollLink>
            <ScrollLink 
            smooth={true} 
  duration={500}
  offset={-80}
               to="about-section"
              onClick={closeMenu}
              className="block px-4 cursor-pointer py-3 rounded-lg text-gray-700 hover:bg-yellow-50 hover:text-yellow-500 font-medium transition-colors"
            >
              About Us
            </ScrollLink>
            <ScrollLink 
              to="Gallery-section"
              onClick={closeMenu}
              smooth={true} 
  duration={500}
  offset={-80}
              className="block px-4 cursor-pointer py-3 rounded-lg text-gray-700 hover:bg-yellow-50 hover:text-yellow-500 font-medium transition-colors"
            >
              Gallery
            </ScrollLink>
            {/* <Link 
              
              to={"/admin/login"}
              onClick={closeMenu}
              className="block mx-4 mt-2 bg-primary hover:bg-yellow-500 text-white hover:text-primary px-6 py-3 rounded-full font-semibold text-center shadow-lg transition-all"
            >
             Admin Login
            </Link> */}
          </div>
        </div>
      </nav>
    </div>
  );
}