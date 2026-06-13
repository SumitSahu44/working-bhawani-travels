import React, { useState } from 'react';

const SeatIcon = ({ status }) => {
  const getColors = () => {
    switch(status) {
      case 'booked':
        return { 
          seat: '#DC2626', 
          back: '#B91C1C', 
          headrest: '#991B1B',
          fabric: '#FECACA'
        };
      case 'selected':
        return { 
          seat: '#2563EB', 
          back: '#1D4ED8', 
          headrest: '#1E40AF',
          fabric: '#DBEAFE'
        };
      default:
        return { 
          seat: '#16A34A', 
          back: '#15803D', 
          headrest: '#166534',
          fabric: '#DCFCE7'
        };
    }
  };
  
  const colors = getColors();
  
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
      {/* Seat Base */}
      <rect x="8" y="25" width="26" height="8" rx="2" fill={colors.seat} stroke={colors.back} strokeWidth="1.5"/>
      
      {/* Seat Back */}
      <rect x="10" y="8" width="22" height="18" rx="2" fill={colors.seat} stroke={colors.back} strokeWidth="1.5"/>
      
      {/* Headrest */}
      <rect x="12" y="5" width="18" height="4" rx="2" fill={colors.headrest}/>
      
      {/* Seat Fabric Pattern */}
      <rect x="12" y="12" width="18" height="12" rx="1" fill={colors.fabric} opacity="0.7"/>
      
      {/* Seat Creases */}
      <path d="M12 16 L30 16" stroke={colors.back} strokeWidth="0.5" opacity="0.3"/>
      <path d="M12 20 L30 20" stroke={colors.back} strokeWidth="0.5" opacity="0.3"/>
      <path d="M12 24 L30 24" stroke={colors.back} strokeWidth="0.5" opacity="0.3"/>
      
      {/* Armrests */}
      <rect x="7" y="25" width="2" height="8" fill={colors.back}/>
      <rect x="33" y="25" width="2" height="8" fill={colors.back}/>
    </svg>
  );
};

const DriverCabin = () => {
  return (
    <div className="bg-gray-800 rounded-lg p-4 mb-6 border-2 border-gray-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center border-2 border-gray-600">
            <div className="w-8 h-1.5 bg-gray-400 rounded-full"></div>
          </div>
          <div className="text-white">
            <div className="text-sm font-semibold">DRIVER CABIN</div>
            <div className="text-xs text-gray-400">Volvo B9R</div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-gray-700 px-3 py-1 rounded-full">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-xs text-gray-300">READY</span>
        </div>
      </div>
    </div>
  );
};

const SeatLegend = () => (
  <div className="flex justify-center gap-6 mb-6">
    <div className="flex items-center gap-2">
      <SeatIcon status="available" />
      <span className="text-sm text-gray-600 font-medium">Available</span>
    </div>
    <div className="flex items-center gap-2">
      <SeatIcon status="selected" />
      <span className="text-sm text-gray-600 font-medium">Selected</span>
    </div>
    <div className="flex items-center gap-2">
      <SeatIcon status="booked" />
      <span className="text-sm text-gray-600 font-medium">Booked</span>
    </div>
  </div>
);

export default function Bus() {
  const [seats, setSeats] = useState({
    left: [
      [false, true], [true, false], [false, true], [true, false], [false, false],
      [true, false], [false, true], [true, false], [false, false], [true, true],
      [false, true], [true, false]
    ],
    right: [
      [false, true, false], [true, false, true], [false, true, false], [true, false, true], 
      [false, false, true], [true, false, false], [false, true, true], [true, false, false],
      [false, true, false], [true, true, false], [false, false, true], [true, false, true]
    ]
  });

  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleSeatClick = (side, rowIndex, seatIndex) => {
    if (seats[side][rowIndex][seatIndex]) return;

    const seatId = `${side}-${rowIndex}-${seatIndex}`;
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const getSeatStatus = (side, rowIndex, seatIndex) => {
    if (seats[side][rowIndex][seatIndex]) return 'booked';
    if (selectedSeats.includes(`${side}-${rowIndex}-${seatIndex}`)) return 'selected';
    return 'available';
  };

  const totalSeats = 60;
  const bookedSeats = [...seats.left.flat(), ...seats.right.flat()].filter(s => s).length;
  const availableSeats = totalSeats - bookedSeats - selectedSeats.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-4 border">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-sm font-semibold text-gray-700">LUXURY AC SLEEPER</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bus Seat Selection</h1>
          <p className="text-gray-600">Choose your preferred seats</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border">
            <div className="text-2xl font-bold text-green-600">{availableSeats}</div>
            <div className="text-sm text-gray-500 mt-1">Available</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border">
            <div className="text-2xl font-bold text-red-600">{bookedSeats}</div>
            <div className="text-sm text-gray-500 mt-1">Booked</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border">
            <div className="text-2xl font-bold text-blue-600">{selectedSeats.length}</div>
            <div className="text-sm text-gray-500 mt-1">Selected</div>
          </div>
        </div>

        {/* Bus Layout */}
        <div className="bg-white rounded-2xl shadow-lg border p-6 mb-8">
          <DriverCabin />
          <SeatLegend />

          <div className="flex gap-8 justify-center items-start">
            {/* Left Seats - 2 columns */}
            <div className="flex flex-col gap-4">
              {seats.left.map((seatPair, rowIndex) => (
                <div key={rowIndex} className="flex gap-4">
                  {seatPair.map((isBooked, seatIndex) => {
                    const status = getSeatStatus('left', rowIndex, seatIndex);
                    return (
                      <button
                        key={seatIndex}
                        onClick={() => handleSeatClick('left', rowIndex, seatIndex)}
                        disabled={isBooked}
                        className={`${isBooked ? 'cursor-not-allowed opacity-60' : 'hover:scale-105 cursor-pointer active:scale-95'} transition-transform duration-200`}
                      >
                        <SeatIcon status={status} />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Aisle */}
            <div className="w-16 bg-gradient-to-b from-gray-100 to-gray-200 rounded-lg my-2 h-full min-h-[500px] border-l border-r border-gray-300"></div>

            {/* Right Seats - 3 columns */}
            <div className="flex flex-col gap-4">
              {seats.right.map((seatRow, rowIndex) => (
                <div key={rowIndex} className="flex gap-4">
                  {seatRow.map((isBooked, seatIndex) => {
                    const status = getSeatStatus('right', rowIndex, seatIndex);
                    return (
                      <button
                        key={seatIndex}
                        onClick={() => handleSeatClick('right', rowIndex, seatIndex)}
                        disabled={isBooked}
                        className={`${isBooked ? 'cursor-not-allowed opacity-60' : 'hover:scale-105 cursor-pointer active:scale-95'} transition-transform duration-200`}
                      >
                        <SeatIcon status={status} />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Bus Features */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                <div className="w-4 h-0.5 bg-white"></div>
              </div>
              <div className="text-sm text-gray-600">
                <div className="font-medium">Exit Door</div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-600 rounded-lg flex items-center justify-center">
                <div className="w-3 h-3 rounded-full border border-white"></div>
              </div>
              <div className="text-sm text-gray-600">
                <div className="font-medium">Restroom</div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="bg-white rounded-2xl shadow-lg border p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Booking Summary</h3>
          
          {selectedSeats.length > 0 ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Selected Seats</p>
                  <p className="text-2xl font-bold text-blue-600">{selectedSeats.length} Seats</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                  <p className="text-2xl font-bold text-green-600">₹{selectedSeats.length * 850}</p>
                </div>
              </div>
              
              <button className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg shadow-sm">
                Continue to Payment
              </button>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <SeatIcon status="available" />
              </div>
              <p className="text-gray-500">Select seats to continue booking</p>
              <p className="text-sm text-gray-400 mt-1">Click on available seats to select them</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}