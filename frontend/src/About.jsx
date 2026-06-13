import React from 'react';
import { Check, Quote } from 'lucide-react';

export default function About() {
  return (
    <div id="about-section" className="bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 pb-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
        {/* Left Side - Image and Quote */}
        <div className="relative order-2 lg:order-1">
          <div className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="about.jpg"
              alt="Professional bus driver"
              className="w-full h-64 sm:h-80 md:h-96 lg:h-[36rem] xl:h-[40rem] object-cover"
            />
          </div>
          
          {/* Quote Box */}
          <div className="absolute w-1/2 sm:w-4/5 md:w-3/4 lg:w-3/4 -bottom-24 z-2 sm:-bottom-16 lg:-bottom-20 left-4 sm:left-6 md:left-8 lg:-left-20 right-4 sm:right-8 bg-primary text-white rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 shadow-xl">
            <div className="text-orange-500 text-2xl sm:text-3xl lg:text-4xl mb-2 sm:mb-3">
              <Quote className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10"/> 
            </div>
            <p className="text-gray-200 mb-3 sm:mb-4 leading-relaxed text-xs sm:text-base">At Bhawani Travels, we connect destinations and create memorable journeys.
            </p>
            <p className="font-semibold text-white text-sm sm:text-base">John Doe</p>
          </div>
        </div>

        {/* Right Side - Content */}
        <div className="space-y-4 sm:space-y-6 order-1 lg:order-2 mt-16 sm:mt-20 lg:mt-0">
          <div>
            <p className="text-gray-600 font-semibold tracking-wider uppercase text-xs sm:text-xl  ">
              ABOUT US
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-2 sm:mb-3">
              Driven to Deliver
            </h1>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-primary  mb-4 sm:mb-6">
              Excellence
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-lg">
             At Bustion, we provide safe, reliable, and comfortable group transport. Modern buses, professional drivers, and exceptional support make every journey seamless and stress-free
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700 text-xs sm:text-base">Reliable Service</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700 text-xs sm:text-base">Professional Drivers</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700 text-xs sm:text-base">Comfortable Rides</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700 text-xs sm:text-base">Custom Solutions</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700 text-xs sm:text-base">Affordable Pricing</span>
            </div>
            <div className="flex items-start gap-2">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mt-1 flex-shrink-0" />
              <span className="text-gray-700 text-xs sm:text-base">Exceptional Support</span>
            </div>
          </div>

         

          {/* Stats Box */}
          <div className="bg-primary rounded-xl sm:rounded-2xl p-6 sm:p-8 mt-3 sm:mt-8">
            <div className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              <div className="text-center sm:text-left">
                <div className="text-xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">460+</div>
                <div className="text-gray-300 text-[10px] sm:text-sm uppercase tracking-wider">Active Driver</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">90%</div>
                <div className="text-gray-300 text-[10px] sm:text-sm uppercase tracking-wider">Happy Client</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">15+</div>
                <div className="text-gray-300 text-[10px] sm:text-sm uppercase tracking-wider">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}