import React, { useState, useEffect } from 'react';
import { ArrowLeft, Armchair as SeatIcon, Bus, Calendar, Clock, Users, CreditCard, Mars, Venus, MapPin, Clock as ClockIcon } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const API_URL = `${import.meta.env.VITE_BACKEND_URL}`;

export default function UserBooking({ bus, loading, onBack }) {
  const [localBus, setLocalBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', gender: '' });
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);
  const [hoveredSeat, setHoveredSeat] = useState(null);

  useEffect(() => {
    if (bus) setLocalBus(bus);
  }, [bus]);

  if (!bus || loading || !localBus) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-2 sm:p-4">
        <div className="text-center animate-pulse">
          <Bus className="w-16 h-16 text-indigo-400 mx-auto mb-4 drop-shadow-lg" />
          <p className="text-gray-600 text-lg font-medium">{loading ? 'Loading journey details...' : 'No bus data available'}</p>
        </div>
      </div>
    );
  }

  const toggleSeat = (seatNumber) => {
    const seat = localBus.seats.find(s => s.seatNumber === seatNumber);
    if (!seat || seat.isBooked) return;

    setSelectedSeats(prev =>
      prev.includes(seatNumber) ? prev.filter(s => s !== seatNumber) : [...prev, seatNumber]
    );
  };

  const getSeatColor = (seat) => {
    if (seat.isBooked) return 'linear-gradient(135deg, #ef4444, #dc2626)';
    if (selectedSeats.includes(seat.seatNumber)) return 'linear-gradient(135deg, #3b82f6, #2563eb)';
    return 'linear-gradient(135deg, #10b981, #059669)';
  };

  const handleBook = async () => {
    if (!bookingForm.name || !bookingForm.email || !bookingForm.gender) {
      toast.error('Please fill all details including gender');
      return;
    }
    if (selectedSeats.length === 0) {
      toast.error('Please select at least one seat');
      return;
    }

    setLocalLoading(true);
    try {
      for (const seatNumber of selectedSeats) {
        const res = await fetch(`${API_URL}/user/book`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            busId: localBus._id, 
            name: bookingForm.name, 
            email: bookingForm.email, 
            userGender: bookingForm.gender, 
            seatNumber 
          })
        });
        const data = await res.json();
        if (!data.success) throw new Error(data.message);
      }

      // Update local bus state
      setLocalBus(prev => ({
        ...prev,
        seats: prev.seats.map(s =>
          selectedSeats.includes(s.seatNumber) ? { ...s, isBooked: true, gender: bookingForm.gender } : s
        )
      }));

      toast.success(`Booking confirmed for ${selectedSeats.length} seat(s)!`);
      setSelectedSeats([]);
      setBookingForm({ name: '', email: '', gender: '' });
      setShowBookingForm(false);
    } catch (err) {
      toast.error(err.message || 'Booking failed');
    } finally {
      setLocalLoading(false);
    }
  };

  const renderSeat = (seat) => (
    <div key={seat.seatNumber} className="relative group">
      <button
        onClick={() => toggleSeat(seat.seatNumber)}
        onMouseEnter={() => setHoveredSeat(seat.seatNumber)}
        onMouseLeave={() => setHoveredSeat(null)}
        disabled={seat.isBooked}
        className="relative p-0 flex items-center justify-center flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-all duration-200"
        title={`Seat ${seat.seatNumber} - ₹${seat.price}`}
      >
        <div 
          className="w-10 h-24 rounded-xl flex items-center justify-center shadow-lg transition-all duration-200 group-hover:shadow-xl border-2 border-white/20"
          style={{ background: getSeatColor(seat) }}
        >
          <span className="text-white text-sm font-bold drop-shadow-sm">{seat.seatNumber}</span>
        </div>
        {seat.isBooked && seat.gender && (
          <div className="absolute -top-2 -right-1 w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center shadow-lg ring-2 ring-white">
            {seat.gender === 'female' ? (
              <Venus className="w-3 h-3 text-pink-300" />
            ) : (
              <Mars className="w-3 h-3 text-blue-300" />
            )}
          </div>
        )}
      </button>
      {/* {hoveredSeat === seat.seatNumber && (
        <div className="absolute -top-32 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-md shadow-xl rounded-xl p-4 text-sm border border-gray-200 z-20 min-w-[120px] text-center animate-fade-in">
          <div className="flex items-center justify-center gap-2 mb-2">
            <SeatIcon className="w-4 h-4 text-gray-600" />
            <span className="font-semibold text-gray-800">Seat {seat.seatNumber}</span>
          </div>
          <div className="flex items-center justify-center gap-1 text-xs text-gray-600 mb-2">
            <CreditCard className="w-3 h-3" />
            <span>₹{seat.price}</span>
          </div>
          <div className={`flex items-center justify-center gap-1 text-xs font-medium ${seat.isBooked ? 'text-red-500' : 'text-green-500'}`}>
            {seat.isBooked ? (
              <>
                <ClockIcon className="w-3 h-3" />
                <span>Booked</span>
              </>
            ) : (
              <>
                <ClockIcon className="w-3 h-3" />
                <span>Available</span>
              </>
            )}
          </div>
        </div>
      )} */}
    </div>
  );

  const renderBusSeats = () => {
    if (!localBus.seats || localBus.seats.length === 0) return <p className="text-gray-500 italic">No seats available</p>;

    const seats = [...localBus.seats].sort((a, b) => a.seatNumber - b.seatNumber);
    const rows = [];

    for (let i = 0; i < seats.length; i += 6) {
      const leftSeats = seats.slice(i, i + 2);
      const rightTopSeats = seats.slice(i + 2, i + 4);
      const rightBottomSeats = seats.slice(i + 4, i + 6);

      rows.push(
        <div key={i} className="flex justify-between items-center mb-8 min-w-max px-2 sm:px-4">
          {/* Left side: 2 seats in one horizontal container */}
          <div className="flex gap-2">
            <div className="flex gap-2 bg-gray-50 rounded-xl p-2 shadow-sm border border-gray-200">
              {leftSeats.map(renderSeat)}
            </div>
          </div>
          
          {/* Aisle - vertical line */}
          <div className="h-32 w-1 bg-gray-300 rounded-full mx-2 sm:mx-4 flex-shrink-0"></div>
          
          {/* Right side: 4 seats in two horizontal containers side by side in one row */}
          <div className="flex gap-2">
            <div className="flex gap-2 bg-gray-50 rounded-xl p-2 shadow-sm border border-gray-200">
              {rightTopSeats.map(renderSeat)}
            </div>
            <div className="flex gap-2 bg-gray-50 rounded-xl p-2 shadow-sm border border-gray-200">
              {rightBottomSeats.map(renderSeat)}
            </div>
          </div>
        </div>
      );
    }

    return rows;
  };

  const totalPrice = selectedSeats.reduce((sum, seatNum) => {
    const seat = localBus.seats.find(s => s.seatNumber === seatNum);
    return sum + (seat ? seat.price : 0);
  }, 0);

  return (
    <div className="min-h-screen  p-2 sm:p-4">
      <button 
        onClick={onBack} 
        className="mb-4 sm:mb-6 flex items-center gap-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors duration-200"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Search
      </button>
      
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden max-w-2xl mx-auto p-6">
        {/* Bus Header */}
        <div className="text-center mb-6 pb-4 border-b border-gray-100">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text">
            {localBus.busNumber}
          </h2>
          <div className="flex justify-center items-center gap-2 text-sm text-gray-500">
            <Bus className="w-6 h-6 text-indigo-500" />
            <span>Sleeper Coach</span>
          </div>
        </div>

        {/* Bus Details - Enhanced */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-3 p-4 bg-indigo-50 rounded-xl shadow-sm">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Calendar className="w-5 h-5 text-indigo-600" />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-sm">{localBus.date}</div>
              <div className="text-xs text-gray-500">Travel Date</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl shadow-sm">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Clock className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-sm">{localBus.departureTime}</div>
              <div className="text-xs text-gray-500">Departure</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl shadow-sm">
            <div className="p-2 bg-gray-100 rounded-lg">
              <Clock className="w-5 h-5 text-gray-500" />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-sm">{localBus.arrivalTime}</div>
              <div className="text-xs text-gray-500">Arrival</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl shadow-sm">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="font-bold text-gray-800 text-sm">{localBus.seats.filter(s => !s.isBooked).length}</div>
              <div className="text-xs text-gray-500">Seats Available</div>
            </div>
          </div>
        </div>

        {/* Seat Selection */}
        <div className="mb-6">
          <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
            <SeatIcon className="w-5 h-5 text-indigo-600" />
            Select Your Seat(s)
          </h3>
          <div className="bg-gradient-to-b from-gray-50 to-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-inner overflow-hidden">
            {renderBusSeats()}
          </div>
        </div>

        {/* Selected Seats & Total */}
        {selectedSeats.length > 0 && (
          <div className="mb-4 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-l-4 border-indigo-500 shadow-sm">
            <p className="text-sm font-medium text-gray-700">
              Selected: <span className="text-indigo-600 font-semibold">{selectedSeats.join(', ')}</span> | 
              Total: <span className="text-green-600 font-bold">₹{totalPrice}</span>
            </p>
          </div>
        )}

        {/* Booking Action */}
        {!showBookingForm ? (
          <button
            onClick={() => setShowBookingForm(true)}
            disabled={selectedSeats.length === 0 || localLoading}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <CreditCard className="w-5 h-5" />
            Proceed to Book ({selectedSeats.length} Seat{selectedSeats.length > 1 ? 's' : ''})
          </button>
        ) : (
          <div className="space-y-3">
            <input 
              type="text" 
              placeholder="Full Name" 
              value={bookingForm.name} 
              onChange={e => setBookingForm({...bookingForm, name: e.target.value})}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
            <input 
              type="email" 
              placeholder="Email" 
              value={bookingForm.email} 
              onChange={e => setBookingForm({...bookingForm, email: e.target.value})}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
            <select 
              value={bookingForm.gender} 
              onChange={e => setBookingForm({...bookingForm, gender: e.target.value})} 
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none bg-white"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            <div className="flex gap-3 pt-2">
              <button 
                onClick={() => setShowBookingForm(false)} 
                className="flex-1 border border-gray-300 py-3 rounded-xl hover:bg-gray-50 transition-colors font-medium"
              >
                Cancel
              </button>
              <button 
                onClick={handleBook} 
                disabled={localLoading} 
                className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {localLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Booking...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    Confirm & Pay
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
      `}</style>

      <ToastContainer 
        position="top-right" 
        autoClose={5000} 
        theme="colored"
        toastClassName="bg-gradient-to-r from-indigo-500 to-purple-600"
      />
    </div>
  );
}