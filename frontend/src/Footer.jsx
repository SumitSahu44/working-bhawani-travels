import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ChevronRight } from 'lucide-react';

export default function ModernFooter() {
  return (
    <div className="flex flex-col bg-gray-50">
      {/* Footer */}
      <footer className="bg-gradient-to-br from-[#025e97] via-blue-800 to-[#025e97] text-white">
        {/* Decorative Top Border */}
        <div className="h-1 bg-gradient-to-r from-blue-400 via-yellow-500 to-blue-400"></div>
        
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            
            {/* Company Info */}
            <div>
              <h3 className="text-xl text-secondary font-bold mb-4 relative pb-2">
                Express Travels
                <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-yellow-400"></span>
              </h3>
              <p className="text-blue-200 mb-4 leading-relaxed">
                Premium bus travel services across cities. Comfortable journeys, modern amenities, and on-time arrivals guaranteed.
              </p>
              <div className="flex space-x-3">
                <a href="#" className="w-9 h-9 bg-blue-700 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-all duration-300">
                  <Facebook size={18} />
                </a>
                <a href="#" className="w-9 h-9 bg-blue-700 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-all duration-300">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-9 h-9 bg-blue-700 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-all duration-300">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-9 h-9 bg-blue-700 hover:bg-cyan-500 rounded-full flex items-center justify-center transition-all duration-300">
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-secondary relative pb-2">
                Quick Links
                <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-yellow-400"></span>
              </h3>
              <ul className="space-y-2">
                {['Home', 'Book a Ticket', 'Bus Routes', 'Offers', 'About Us', 'Contact'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-blue-200 hover:text-yellow-400 flex items-center transition-colors duration-200 group">
                      <ChevronRight size={16} className="mr-1 group-hover:translate-x-1 transition-transform" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-xl font-bold text-secondary mb-4 relative pb-2">
                Our Services
                <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-yellow-400"></span>
              </h3>
              <ul className="space-y-2">
                {['Luxury Coaches', 'Sleeper Buses', 'WiFi Onboard', 'Refreshment Services', '24/7 Customer Support', 'Travel Packages'].map((service) => (
                  <li key={service}>
                    <a href="#" className="text-blue-200 hover:text-yellow-400 flex items-center transition-colors duration-200 group">
                      <ChevronRight size={16} className="mr-1 group-hover:translate-x-1 transition-transform" />
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-xl text-secondary font-bold mb-4 relative pb-2">
                Contact Us
                <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-yellow-400"></span>
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start text-blue-200">
                  <MapPin size={18} className="mr-3 mt-1 text-yellow-400 flex-shrink-0" />
                  <span>45 Express Lane, Travel City, TC 45678</span>
                </li>
                <li className="flex items-center text-blue-200">
                  <Phone size={18} className="mr-3 text-yellow-400 flex-shrink-0" />
                  <a href="tel:+911234567890" className="hover:text-yellow-400 transition-colors">
                    +91 12345 67890
                  </a>
                </li>
                <li className="flex items-center text-blue-200">
                  <Mail size={18} className="mr-3 text-yellow-400 flex-shrink-0" />
                  <a href="mailto:support@expresstravels.com" className="hover:text-yellow-400 transition-colors">
                    support@expresstravels.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-blue-700">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-blue-200 text-sm">
                © 2025 Express Travels. All rights reserved.
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="#" className="text-blue-200 hover:text-yellow-400 transition-colors">Privacy Policy</a>
                <a href="#" className="text-blue-200 hover:text-yellow-400 transition-colors">Terms & Conditions</a>
                <a href="#" className="text-blue-200 hover:text-yellow-400 transition-colors">Support</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
