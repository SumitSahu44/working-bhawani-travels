import React, { useState } from 'react';
import { Wifi, Battery, Wind, Bed, Armchair, Monitor, Coffee, Shield, Star } from 'lucide-react';

const BusDetails = () => {
  const [activeImage, setActiveImage] = useState(0);

  const busImages = [
    "/feature1.png",
    "/feature2.png",
    "/feature3.png"
  ];

  const leftFeatures = [
    {
      icon: <Wind className="w-8 h-8 text-blue-500" />,
      title: "AC / Non-AC Options",
      description: "Choose between fully air-conditioned luxury coaches or well-ventilated non-AC buses based on your preference and budget."
    },
    {
      icon: <Bed className="w-8 h-8 text-purple-500" />,
      title: "Sleeper Coaches",
      description: "Premium sleeper buses with comfortable berths for long-distance journeys, ensuring you arrive well-rested."
    },
    {
      icon: <Wifi className="w-8 h-8 text-green-500" />,
      title: "High-Speed WiFi",
      description: "Stay connected throughout your journey with complimentary high-speed internet access on all premium buses."
    }
  ];

  const rightFeatures = [
    {
      icon: <Battery className="w-8 h-8 text-orange-500" />,
      title: "USB Charging Ports",
      description: "Multiple charging points at every seat to keep all your devices poweyellow up during the entire trip."
    },
    {
      icon: <Armchair className="w-8 h-8 text-yellow-500" />,
      title: "Reclining Seats",
      description: "Ergonomically designed push-back seats with ample legroom for maximum comfort on long routes."
    },
    {
      icon: <Monitor className="w-8 h-8 text-indigo-500" />,
      title: "Entertainment System",
      description: "Individual screens with movies, music, and games to keep you entertained throughout your journey."
    }
  ];

  const extraAmenities = [
    { icon: <Coffee />, text: "Complimentary Refreshments" },
    { icon: <Shield />, text: "GPS Tracking & Safety" },
    { icon: <Star />, text: "Professional Drivers" }
  ];

  return (
    <div id="Features-section" className="relative bg-gradient-to-b from-gray-50 to-white py-20 overflow-hidden">
      {/* Background Decorations
      <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div> */}

      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-yellow-500 font-semibold text-sm tracking-wider uppercase mb-3">
            OUR FLEET
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-2 sm:mb-3">
            Premium Bus Features
          </h2>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            Experience world-class comfort and amenities designed for the perfect journey
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Side Features */}
          <div className="lg:col-span-4 space-y-8">
            {leftFeatures.map((feature, index) => (
              <div 
                key={index}
                className="flex gap-4 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center">
                    {feature.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm lg:text-base leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Center - Bus Image */}
          <div className="lg:col-span-4">
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={busImages[activeImage]}
                  alt="Bus Interior"
                  className="w-full h-96 lg:h-[500px] object-cover"
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                
                {/* Image Label */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4">
                    <p className="text-gray-900 font-bold text-lg">Premium Coach Interior</p>
                    <p className="text-gray-600 text-sm">Luxury travel experience</p>
                  </div>
                </div>
              </div>

              {/* Image Thumbnails */}
              <div className="flex gap-3 mt-4 justify-center">
                {busImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-3 transition-all ${
                      activeImage === index 
                        ? 'border-yellow-500 scale-110 shadow-lg' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={busImages[index]}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Floating Badge */}
              {/* <div className="absolute -top-4 -left-4 bg-gradient-to-br from-yellow-500 to-pink-500 text-white px-6 py-3 rounded-full shadow-xl">
                <p className="font-bold text-sm">5 Star Rated</p>
              </div> */}
            </div>
          </div>

          {/* Right Side Features */}
          <div className="lg:col-span-4 space-y-8">
            {rightFeatures.map((feature, index) => (
              <div 
                key={index}
                className="flex gap-4 p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl flex items-center justify-center">
                    {feature.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Extra Amenities */}
        <div className="mt-16">
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-white text-center mb-8">
              Additional Premium Amenities
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {extraAmenities.map((amenity, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all"
                >
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-white">
                    {amenity.icon}
                  </div>
                  <p className="text-white font-semibold text-lg">{amenity.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default BusDetails;