// src/Hero.jsx (Updated: Dynamic dropdowns from admin buses via /api/user/buses, filtering works in BusList, booking already handled in UserBooking)
// Replaced alert with react-toastify for error messages
// Added ToastContainer inside for self-contained setup
import React, { useEffect, useRef, useState } from 'react';
import { Bus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify'; // Import toast and ToastContainer
import 'react-toastify/dist/ReactToastify.css'; // Import CSS for toastify

const API_URL = `${import.meta.env.VITE_BACKEND_URL}` ;

const Hero = () => {
  const [departure, setDeparture] = useState('');
  const [arrival, setArrival] = useState('');
  const [journeyDate, setJourneyDate] = useState('');
  const [name, setName] = useState('');
  const [stops, setStops] = useState({ from: [], to: [] });
  const [loadingStops, setLoadingStops] = useState(true);
  
  const textRef = useRef(null);
  const formRef = useRef(null);
  const navigate = useNavigate();

  // Fetch unique from/to from admin buses (via user route for security)
  useEffect(() => {
    const fetchStops = async () => {
      try {
        const res = await fetch(`${API_URL}/user/buses`); // Use user route to get all buses
        if (!res.ok) throw new Error('Failed to fetch buses');
        const data = await res.json();
        if (data.success) {
          const buses = data.buses || [];
          const uniqueFrom = [...new Set(buses.map(bus => bus.from))].sort();
          const uniqueTo = [...new Set(buses.map(bus => bus.to))].sort();
          setStops({ from: uniqueFrom, to: uniqueTo });
          // Pre-select first if available
          if (uniqueFrom.length > 0) setDeparture(uniqueFrom[0]);
          if (uniqueTo.length > 0) setArrival(uniqueTo[0]);
        }
      } catch (err) {
        console.error('Error fetching stops:', err);
        toast.error('Failed to load bus stops. Using fallback options.'); // Added toast error for fetch failure
        // Fallback static options
        setStops({
          from: ['New York City', 'Los Angeles', 'Chicago', 'Boston'],
          to: ['Washington D.C.', 'Philadelphia', 'Baltimore', 'Miami']
        });
      } finally {
        setLoadingStops(false);
      }
    };
    fetchStops();
  }, []);

  useEffect(() => {
    const text = textRef.current;
    const form = formRef.current;
    if (text && form) {
      setTimeout(() => {
        text.style.opacity = '1';
        text.style.transform = 'translateY(0)';
      }, 200);
      setTimeout(() => {
        form.style.opacity = '1';
        form.style.transform = 'translateY(0)';
      }, 500);
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching:', { name, departure, arrival, journeyDate });
    if (!departure || !arrival || !journeyDate) {
      toast.error('Please fill departure, arrival, and date.'); // Replaced alert with toast error
      return;
    }
    // Redirect with params for filtering in UserDashboard/BusList
    navigate(`/user?from=${encodeURIComponent(departure)}&to=${encodeURIComponent(arrival)}&date=${journeyDate}`);
  };

  return (
    <>
      <div className="relative bg-gray-900 overflow-hidden">
        <div className="relative">
          <div className="absolute inset-0">
            <img src="h.jpg" alt="Highway" className="w-full h-full object-cover" />
            <div className="absolute opacity-70 inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/85 to-gray-900/70"></div>
          </div>
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div className="flex-1 flex items-center pt-12 sm:pt-16 md:pt-20 pb-16 sm:pb-20 md:pb-24">
              <div className="container mx-auto px-4 sm:px-6 lg:px-12">
                <div className="max-w-3xl">
                  <div ref={textRef} className="space-y-4 sm:space-y-6 opacity-0" style={{ transform: 'translateY(30px)' }}>
                    <div className="space-y-3 sm:space-y-4">
                      <p className="text-gray-400 text-xs sm:text-sm font-medium tracking-wider uppercase">WELCOME TO BISBUZ</p>
                      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
                        Comfortable Bus Rides
                        <br className="hidden sm:block" />
                        <span className="block sm:inline">For Every Journey You</span>
                        <br className="hidden sm:block" />
                        <span className="block sm:inline">Take</span>
                      </h1>
                    </div>
                    <p className="text-sm sm:text-base lg:text-lg text-gray-400 max-w-xl leading-relaxed">
                      Experience stylish rides without compromising your budget and comfort.
                    </p>
                    {/* <div className="pt-2">
                      <button className="bg-secondary hover-switch text-white font-semibold text-sm sm:text-base px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg shadow-lg">
                        Discover more
                      </button>
                    </div> */} 
                  </div>
                </div>
              </div>
            </div>

            <div className="pb-6 sm:pb-8 relative">
              <div ref={formRef} className="container mx-auto px-4 sm:px-6 lg:px-12 opacity-0" style={{ transform: 'translateY(30px)' }}>
                <form onSubmit={handleSearch} className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-6 items-end">
                    <div className="lg:col-span-2 mb-2 lg:mb-0">
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-800">Find my route</h2>
                    </div>
                    {/* <div className="lg:col-span-2">
                      <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-1.5 sm:mb-2">Your Name</label>
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border-0 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base text-gray-800 placeholder-gray-400"
                      />
                    </div> */}
                    <div className="lg:col-span-3">
                      <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-1.5 sm:mb-2">Departure</label>
                      <select
                        value={departure}
                        onChange={(e) => setDeparture(e.target.value)}
                        disabled={loadingStops}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border-0 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary appearance-none text-sm sm:text-base text-gray-800 cursor-pointer disabled:opacity-50"
                      >
                        {loadingStops ? <option>Loading stops...</option> : stops.from.map((stop, index) => <option key={index} value={stop}>{stop}</option>)}
                      </select>
                    </div>
                    <div className="lg:col-span-3">
                      <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-1.5 sm:mb-2">Arrival</label>
                      <select
                        value={arrival}
                        onChange={(e) => setArrival(e.target.value)}
                        disabled={loadingStops}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border-0 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary appearance-none text-sm sm:text-base text-gray-800 cursor-pointer disabled:opacity-50"
                      >
                        {loadingStops ? <option>Loading stops...</option> : stops.to.map((stop, index) => <option key={index} value={stop}>{stop}</option>)}
                      </select>
                    </div>
                    <div className="lg:col-span-2">
                      <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-1.5 sm:mb-2">Journey Date</label>
                      <input
                        type="date"
                        value={journeyDate}
                        onChange={(e) => setJourneyDate(e.target.value)}
                        className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg border-0 bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base text-gray-800"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div className="lg:col-span-2">
                      <button
                        type="submit"
                        disabled={loadingStops}
                        className="w-full cursor-pointer bg-secondary hover-switch text-white font-semibold px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg flex items-center justify-center gap-2 shadow-lg text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Bus size={18} className="sm:w-5 sm:h-5" />
                        Let's Go
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* ToastContainer added here for self-contained Hero component */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  );
};

export default Hero;