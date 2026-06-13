// Frontend/src/components/AdminPanel.jsx
import React, { useState, useEffect } from 'react';
import { Bus, Plus, Edit2, Trash2, Calendar, Clock, MapPin, Users, X, Check, User, Mail, Ticket, Filter, IndianRupee, AlertTriangle, Mars, Venus } from 'lucide-react';

const API_URL = `${import.meta.env.VITE_BACKEND_URL}`;
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Menu} from "lucide-react";

export default function AdminPanel() {
  const [buses, setBuses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('buses');
  const [showAddBus, setShowAddBus] = useState(false);
  const [showEditBus, setShowEditBus] = useState(false);
  const [editingBus, setEditingBus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [showConfirm, setShowConfirm] = useState(false);
  const [confirmMessage, setConfirmMessage] = useState('');
  const [confirmAction, setConfirmAction] = useState(() => {});
 const navigate = useNavigate();
 const [menuOpen, setMenuOpen] = useState(false);
  const [busForm, setBusForm] = useState({
    busNumber: '',
    from: '',
    to: '',
    date: '',
    departureTime: '',
    arrivalTime: '',
    numSeats: '',
    pricePerSeat: '',
    seats: []
  });

  const [reservedInput, setReservedInput] = useState('');

  const [seatForm, setSeatForm] = useState({
    busId: '',
    seatNumber: '',
    price: '',
    isBooked: false
  });

  useEffect(() => {
    fetchBuses();
    fetchBookings();
  }, []);
  const handleLogout = async (e) => {
    e.preventDefault(); // stop Link default redirect

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/auth/logout`, // 🔹 your API endpoint
        {},
        { withCredentials: true } // include cookies/session
      );

      console.log("Logout successful:", res.data);
      navigate("/"); // redirect to home after logout
    } catch (err) {
      console.error("Logout error:", err);
    }
  };
  const fetchBuses = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/buses`);
      const data = await res.json();
      if (data.success) setBuses(data.buses || []);
    } catch (err) {
      showMessage('error', 'Failed to fetch buses');
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API_URL}/admin/bookings`);
      const data = await res.json();
      if (data.success) setBookings(data.bookings || []);
    } catch (err) {
      showMessage('error', 'Failed to fetch bookings');
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const showConfirmDialog = (msg, action) => {
    setConfirmMessage(msg);
    setConfirmAction(() => action);
    setShowConfirm(true);
  };

  const handleConfirm = () => {
    confirmAction();
    setShowConfirm(false);
    setConfirmMessage('');
    setConfirmAction(() => {});
  };

  const handleCancelConfirm = () => {
    setShowConfirm(false);
    setConfirmMessage('');
    setConfirmAction(() => {});
  };

  const resetBusForm = () => {
    setBusForm({
      busNumber: '',
      from: '',
      to: '',
      date: '',
      departureTime: '',
      arrivalTime: '',
      numSeats: '',
      pricePerSeat: '',
      seats: []
    });
    setReservedInput('');
  };

  const handleAddBus = async () => {
    if (!busForm.busNumber || !busForm.from || !busForm.to || !busForm.date ||
        !busForm.departureTime || !busForm.arrivalTime || busForm.seats.length === 0) {
      showMessage('error', 'All fields are required and seats must be generated');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/admin/add-bus`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(busForm)
      });
      const data = await res.json();
      if (data.success) {
        showMessage('success', `Bus added successfully with ${busForm.seats.filter(s => s.isBooked).length} reserved seats`);
        setBuses([...buses, data.bus]);
        setShowAddBus(false);
        resetBusForm();
      } else {
        showMessage('error', data.message || 'Failed to add bus');
      }
    } catch (err) {
      showMessage('error', 'Failed to add bus');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBus = async () => {
    if (!editingBus || !busForm.busNumber || !busForm.from || !busForm.to ||
        !busForm.date || !busForm.departureTime || !busForm.arrivalTime) {
      showMessage('error', 'All fields are required');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/admin/update-bus/${editingBus._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(busForm)
      });
      const data = await res.json();
      if (data.success) {
        showMessage('success', 'Bus updated successfully');
        setBuses(buses.map(b => b._id === editingBus._id ? data.bus : b));
        setShowEditBus(false);
        setEditingBus(null);
        resetBusForm();
      } else {
        showMessage('error', data.message || 'Failed to update bus');
      }
    } catch (err) {
      showMessage('error', 'Failed to update bus');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBus = (busId) => {
    const action = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/admin/delete-bus/${busId}`, { method: 'DELETE' });
        const data = await res.json();
        if (data.success) {
          showMessage('success', 'Bus deleted successfully');
          setBuses(buses.filter(b => b._id !== busId));
          // Refetch bookings as some may be deleted
          fetchBookings();
        } else {
          showMessage('error', data.message || 'Failed to delete bus');
        }
      } catch (err) {
        showMessage('error', 'Failed to delete bus');
      } finally {
        setLoading(false);
      }
    };
    showConfirmDialog('Are you sure you want to delete this bus? This will also cancel related bookings.', action);
  };

  const handleDeleteAllBuses = () => {
    const action = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/admin/delete-all-buses`, { method: 'DELETE' });
        const data = await res.json();
        if (data.success) {
          setBuses([]);
          showMessage('success', 'All buses deleted successfully');
          fetchBookings(); // Since deleting buses might affect bookings
        } else {
          showMessage('error', data.message || 'Failed to delete all buses');
        }
      } catch (err) {
        showMessage('error', 'Failed to delete all buses');
      } finally {
        setLoading(false);
      }
    };
    showConfirmDialog('Are you sure you want to delete all buses? This action cannot be undone.', action);
  };

  const handleUpdateSeat = async () => {
    if (!seatForm.busId || !seatForm.seatNumber) {
      showMessage('error', 'Bus and seat number are required');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        seatNumber: parseInt(seatForm.seatNumber),
        isBooked: seatForm.isBooked
      };
      if (seatForm.price) payload.price = parseFloat(seatForm.price);

      const res = await fetch(`${API_URL}/admin/update-seat/${seatForm.busId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        showMessage('success', `Seat ${seatForm.isBooked ? 'reserved' : 'unreserved'} successfully`);
        fetchBuses();
        setSeatForm({ busId: '', seatNumber: '', price: '', isBooked: false });
      } else {
        showMessage('error', data.message || 'Failed to update seat');
      }
    } catch (err) {
      showMessage('error', 'Failed to update seat');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = (bookingId) => {
    const action = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/admin/delete-booking/${bookingId}`, { method: 'DELETE' });
        const data = await res.json();
        if (data.success) {
          showMessage('success', 'Booking cancelled successfully');
          setBookings(bookings.filter(b => b._id !== bookingId));
          fetchBuses(); // Refresh seats
        } else {
          showMessage('error', data.message || 'Failed to cancel booking');
        }
      } catch (err) {
        showMessage('error', 'Failed to cancel booking');
      } finally {
        setLoading(false);
      }
    };
    showConfirmDialog('Are you sure you want to cancel this booking?', action);
  };

  const handleDeleteAllBookings = () => {
    const action = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/admin/delete-all-bookings`, { method: 'DELETE' });
        const data = await res.json();
        if (data.success) {
          setBookings([]);
          showMessage('success', 'All bookings deleted successfully');
        } else {
          showMessage('error', data.message || 'Failed to delete all bookings');
        }
      } catch (err) {
        showMessage('error', 'Failed to delete all bookings');
      } finally {
        setLoading(false);
      }
    };
    showConfirmDialog('Are you sure you want to delete all bookings? This action cannot be undone.', action);
  };

  const openEditModal = (bus) => {
    setEditingBus(bus);
    setBusForm({
      busNumber: bus.busNumber,
      from: bus.from,
      to: bus.to,
      date: bus.date,
      departureTime: bus.departureTime,
      arrivalTime: bus.arrivalTime,
      numSeats: '',
      pricePerSeat: '',
      seats: bus.seats || []
    });
    setReservedInput(bus.seats.filter(s => s.isBooked).map(s => s.seatNumber).join(', '));
    setShowEditBus(true);
  };

  const generateSeats = () => {
    const numSeats = parseInt(busForm.numSeats);
    const pricePerSeat = parseFloat(busForm.pricePerSeat);
    if (!numSeats || !pricePerSeat || numSeats <= 0 || pricePerSeat <= 0) {
      showMessage('error', 'Invalid seat configuration: positive integers only');
      return;
    }
    const seats = Array.from({ length: numSeats }, (_, i) => ({
      seatNumber: i + 1,
      price: pricePerSeat,
      isBooked: false
    }));
    setBusForm({ ...busForm, seats });
    setReservedInput(''); // Reset reserved input after generating
    showMessage('success', `${numSeats} seats generated at ₹${pricePerSeat} each`);
  };

  const handleReservedChange = (e) => {
    const value = e.target.value;
    setReservedInput(value);
    if (busForm.seats.length > 0) {
      const reservedNums = value.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n) && n >= 1 && n <= busForm.seats.length);
      const invalidNums = value.split(',').map(s => s.trim()).filter(s => isNaN(parseInt(s)) || parseInt(s) < 1 || parseInt(s) > busForm.seats.length);
      if (invalidNums.length > 0) {
        showMessage('error', `Invalid seat numbers: ${invalidNums.join(', ')}. Must be between 1 and ${busForm.seats.length}`);
        return;
      }
      // Check for duplicates
      const uniqueReserved = [...new Set(reservedNums)];
      if (uniqueReserved.length !== reservedNums.length) {
        showMessage('error', 'Duplicate seat numbers not allowed');
        return;
      }
      const updatedSeats = busForm.seats.map(s => 
        reservedNums.includes(s.seatNumber) ? {...s, isBooked: true} : {...s, isBooked: false}
      );
      setBusForm(prev => ({...prev, seats: updatedSeats}));
    }
  };

  const availableSeats = (seats) => seats ? seats.filter(s => !s.isBooked).length : 0;
  const totalSeats = (seats) => seats ? seats.length : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center flex-shrink-0">
          <img
            src="/logo.jpg"
            alt="Bhawani Travels Logo"
            className="h-8 sm:h-10 lg:h-12 w-auto mr-2"
          />
          <img
            src="/logo2.png"
            alt="Bhawani Travels Text Logo"
            className="h-4 sm:h-5 lg:h-6 w-auto"
          />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-4">
          <Link
            to="/"
            className="bg-green-600  text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors shadow-sm text-sm font-medium"
          >
            Home
          </Link>

          <Link
            to="/"
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors shadow-sm text-sm font-medium"
          >
            Logout
          </Link>

          <button
            onClick={() => {
              resetBusForm();
              setShowAddBus(true);
            }}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors shadow-sm text-sm font-medium flex items-center gap-1.5"
            disabled={loading}
          >
            <Plus size={16} />
            <span>Add Bus</span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden  bg-white border-t shadow-sm flex flex-col gap-3 px-4 py-3">
          <Link
            to="/"
            className="bg-green-600 text-white  px-3 py-2 rounded-md hover:bg-green-700 text-sm font-medium text-center"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <button
            onClick={(e) => {
              handleLogout(e);
              setMenuOpen(false);
            }}
            className="bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-700 text-sm font-medium"
          >
            Logout
          </button>

          <button
            onClick={() => {
              resetBusForm();
              setShowAddBus(true);
              setMenuOpen(false);
            }}
            className="bg-indigo-600 text-white px-3 py-2 rounded-md hover:bg-indigo-700 text-sm font-medium flex items-center justify-center gap-1.5"
            disabled={loading}
          >
            <Plus size={16} />
            Add Bus
          </button>
        </div>
      )}
    </header>

      {/* Message */}
      {message.text && (
        <div className="max-w-7xl mx-auto px-4 mt-4">
          <div className={`p-3 rounded-lg flex items-center gap-2 shadow-sm ${
            message.type === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            {message.type === 'success' ? <Check className="w-4 h-4 flex-shrink-0" /> : <X className="w-4 h-4 flex-shrink-0" />}
            <span className="flex-1 text-sm sm:text-base">{message.text}</span>
          </div>
        </div>
      )}

      {/* Tabs */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex flex-wrap gap-4 sm:space-x-8">
              <button
                onClick={() => setActiveTab('buses')}
                className={`py-3 px-3 border-b-2 font-medium text-sm sm:text-base flex items-center gap-1 rounded-t-md transition-colors ${
                  activeTab === 'buses'
                    ? 'border-indigo-500 text-indigo-600 bg-indigo-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Bus className="w-4 h-4" />
                Buses ({buses.length})
              </button>
              <button
                onClick={() => setActiveTab('bookings')}
                className={`py-3 px-3 border-b-2 font-medium text-sm sm:text-base flex items-center gap-1 rounded-t-md transition-colors ${
                  activeTab === 'bookings'
                    ? 'border-indigo-500 text-indigo-600 bg-indigo-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Ticket className="w-4 h-4" />
                Bookings ({bookings.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Buses Tab */}
        {activeTab === 'buses' && (
          <div className="space-y-4">
            {buses.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4">
                <button
                  onClick={handleDeleteAllBuses}
                  className="flex items-center gap-2 text-red-600 hover:text-red-800 font-medium text-sm sm:text-base"
                  disabled={loading}
                >
                  <Trash2 className="w-4 h-4" />
                  Delete All Buses
                </button>
              </div>
            )}
            {buses.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
                <Bus className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 text-lg font-medium">No buses added yet</p>
                <p className="text-gray-500 text-sm mt-1">Click "Add Bus" to get started</p>
              </div>
            ) : (
              buses.map(bus => (
                <div key={bus._id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4 sm:gap-0">
                      <div className="flex-1 w-full">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between sm:justify-start gap-3 mb-3">
                          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 truncate">{bus.busNumber}</h3>
                          <span className={`px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-medium flex-shrink-0 ${
                            availableSeats(bus.seats) > 0
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {availableSeats(bus.seats)} / {totalSeats(bus.seats)} Available
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                          <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                            <MapPin className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm text-gray-500 truncate">From</p>
                              <p className="font-medium text-gray-900 truncate">{bus.from}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                            <MapPin className="w-4 h-4 text-red-500 flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm text-gray-500 truncate">To</p>
                              <p className="font-medium text-gray-900 truncate">{bus.to}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                            <Calendar className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm text-gray-500 truncate">Date</p>
                              <p className="font-medium text-gray-900 truncate">{bus.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                            <Clock className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm text-gray-500 truncate">Departs</p>
                              <p className="font-medium text-gray-900 truncate">{bus.departureTime}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Arrives: {bus.arrivalTime}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" /> Total Seats: {totalSeats(bus.seats)}
                          </span>
                          <span className="flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-red-500" /> Reserved: {bus.seats.filter(s => s.isBooked).length}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2 self-start sm:self-auto">
                        <button
                          onClick={() => openEditModal(bus)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors flex-shrink-0"
                          title="Edit Bus"
                          disabled={loading}
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteBus(bus._id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors flex-shrink-0"
                          title="Delete Bus"
                          disabled={loading}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {bookings.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4">
                <button
                  onClick={handleDeleteAllBookings}
                  className="flex items-center gap-2  cursor-pointer text-red-600 hover:text-red-800 font-medium text-sm sm:text-base"
                  disabled={loading}
                >
                  <Trash2 className="w-4 h-4" />
                  Delete All Bookings
                </button>
              </div>
            )}
            {bookings.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
                <Ticket className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 text-lg font-medium">No bookings yet</p>
                <p className="text-gray-500 text-sm mt-1">Bookings will appear here once users book seats</p>
              </div>
            ) : (
              bookings.map(booking => {
                const gender = booking.bus?.seats?.find(s => s.seatNumber === booking.seatNumber)?.gender;
                return (
                  <div key={booking._id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                    <div className="p-4 sm:p-6">
                      <div className="flex flex-col sm:flex-row justify-between items-start mb-4 gap-4 sm:gap-0">
                        <div className="flex-1 w-full">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between sm:justify-start gap-3 mb-3">
                            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Booking #{booking._id.slice(-6)}</h3>
                            <span className="px-2.5 py-0.5 bg-green-100 text-green-800 rounded-full text-xs sm:text-sm font-medium flex-shrink-0">Booked</span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                            <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                              <User className="w-4 h-4 text-blue-500 flex-shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs sm:text-sm text-gray-500 truncate">Passenger</p>
                                <p className="font-medium text-gray-900 truncate">{booking.name}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                              <Mail className="w-4 h-4 text-green-500 flex-shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs sm:text-sm text-gray-500 truncate">Email</p>
                                <p className="font-medium text-gray-900 truncate">{booking.email}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                              <Users className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                              <div className="min-w-0">
                                <p className="text-xs sm:text-sm text-gray-500 truncate">Seat & Price</p>
                                <p className="font-medium text-gray-900 truncate">Seat {booking.seatNumber} - ₹{booking.price}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm sm:text-base text-gray-600">
                              {gender === 'male' ? (
                                <Mars className="w-4 h-4 text-blue-500 flex-shrink-0" />
                              ) : gender === 'female' ? (
                                <Venus className="w-4 h-4 text-pink-500 flex-shrink-0" />
                              ) : null}
                              <div className="min-w-0">
                                <p className="text-xs sm:text-sm text-gray-500 truncate">Gender</p>
                                {gender && (
                                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                                    gender === 'male'
                                      ? 'bg-blue-100 text-blue-800'
                                      : 'bg-pink-100 text-pink-800'
                                  }`}>
                                    {gender.charAt(0).toUpperCase() + gender.slice(1)}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500 mb-3">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" /> {new Date(booking.bookedAt).toLocaleDateString()}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {new Date(booking.bookedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          {/* Bus Details */}
                          {booking.bus && (
                            <div className="bg-gray-50 p-3 rounded-md">
                              <h4 className="font-medium text-gray-900 text-sm sm:text-base mb-2">Bus Details</h4>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-600">
                                <div><span className="font-medium">Bus:</span> {booking.bus.busNumber}</div>
                                <div><span className="font-medium">From:</span> {booking.bus.from}</div>
                                <div><span className="font-medium">To:</span> {booking.bus.to}</div>
                                <div><span className="font-medium">Date:</span> {booking.bus.date}</div>
                                <div><span className="font-medium">Dep:</span> {booking.bus.departureTime}</div>
                                <div><span className="font-medium">Arr:</span> {booking.bus.arrivalTime}</div>
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="flex gap-2 self-start sm:self-auto">
                          <button
                            onClick={() => handleCancelBooking(booking._id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors flex-shrink-0"
                            title="Cancel Booking"
                            disabled={loading}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

      </main>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-red-100 rounded-lg flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 flex-1">Confirm Action</h3>
              </div>
              <p className="text-gray-600 mb-6 text-sm sm:text-base whitespace-pre-wrap">{confirmMessage}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={handleCancelConfirm}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex-1 sm:flex-none text-sm sm:text-base"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={loading}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50 flex-1 sm:flex-none text-sm sm:text-base"
                >
                  {loading ? 'Processing...' : 'Confirm Delete'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Bus Modal */}
      {(showAddBus || (showEditBus && editingBus)) && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm sm:max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-4 sm:p-6">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 rounded-lg flex-shrink-0">
                    <Bus className="w-5 h-5 text-indigo-600" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    {showAddBus ? 'Add New Bus' : 'Edit Bus'}
                  </h2>
                </div>
                <button
                  onClick={() => {
                    setShowAddBus(false);
                    setShowEditBus(false);
                    setEditingBus(null);
                    resetBusForm();
                  }}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-md hover:bg-gray-100 flex-shrink-0"
                  disabled={loading}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form className="space-y-5">
                {/* Bus Details Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Bus className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                    <label className="block text-sm sm:text-base font-semibold text-gray-700">Bus Number *</label>
                  </div>
                  <input
                    type="text"
                    value={busForm.busNumber}
                    onChange={(e) => setBusForm({ ...busForm, busNumber: e.target.value })}
                    placeholder="e.g., Bhawani Travels"
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm sm:text-base"
                    disabled={loading}
                  />
                </div>

                {/* Route Section */}
                <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <h3 className="text-sm sm:text-base font-semibold text-gray-700">Route Details</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs sm:text-sm text-gray-500 mb-1">From *</label>
                      <input
                        type="text"
                        value={busForm.from}
                        onChange={(e) => setBusForm({ ...busForm, from: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm sm:text-base"
                        disabled={loading}
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm text-gray-500 mb-1">To *</label>
                      <input
                        type="text"
                        value={busForm.to}
                        onChange={(e) => setBusForm({ ...busForm, to: e.target.value })}
                        className="w-full px-3 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm sm:text-base"
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>

                {/* Schedule Section */}
                <div className="bg-indigo-50 p-3 sm:p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar className="w-4 h-4 text-indigo-500 flex-shrink-0" />
                    <h3 className="text-sm sm:text-base font-semibold text-gray-700">Schedule</h3>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs sm:text-sm text-gray-500 mb-1">Date *</label>
                      <input
                        type="date"
                        value={busForm.date}
                        onChange={(e) => setBusForm({ ...busForm, date: e.target.value })}
                        className="w-full px-3 cursor-pointer py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm sm:text-base"
                        disabled={loading}
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block  text-xs sm:text-sm text-gray-500 mb-1">Departure *</label>
                        <input
                          type="time"
                          value={busForm.departureTime}
                          onChange={(e) => setBusForm({ ...busForm, departureTime: e.target.value })}
                          className="w-full cursor-pointer px-3 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm sm:text-base"
                          disabled={loading}
                        />
                      </div>
                      <div>
                        <label className="block text-xs sm:text-sm text-gray-500 mb-1">Arrival *</label>
                        <input
                          type="time"
                          value={busForm.arrivalTime}
                          onChange={(e) => setBusForm({ ...busForm, arrivalTime: e.target.value })}
                          className="w-full  cursor-pointer px-3 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm sm:text-base"
                          disabled={loading}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Seats Section - Only for Add/Edit */}
                {(showAddBus || showEditBus) && (
                  <div className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <h3 className="text-sm font-semibold text-gray-900">Seats Configuration</h3>
                      </div>
                      <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-md">
                        {busForm.seats.length} seats, {busForm.seats.filter(s => s.isBooked).length} reserved
                      </span>
                    </div>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Number of Seats *</label>
                          <input
                            type="number"
                            min="1"
                            value={busForm.numSeats}
                            onChange={(e) => setBusForm({ ...busForm, numSeats: e.target.value })}
                            placeholder="e.g., 40"
                            className="w-full px-3 py-2.5 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm"
                            disabled={loading || showEditBus}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">Price per Seat (₹) *</label>
                          <div className="relative">
                            <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              value={busForm.pricePerSeat}
                              onChange={(e) => setBusForm({ ...busForm, pricePerSeat: e.target.value })}
                              placeholder="e.g., 500"
                              className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm"
                              disabled={loading || showEditBus}
                            />
                          </div>
                        </div>
                      </div>
                      {!showEditBus && (
                        <button
                          type="button"
                          onClick={generateSeats}
                          disabled={loading || !busForm.numSeats || !busForm.pricePerSeat}
                          className="w-full bg-green-600 text-white py-2.5 rounded-md font-medium hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 text-sm"
                        >
                          <Plus className="w-4 h-4" />
                          {busForm.seats.length > 0 ? 'Regenerate Seats' : 'Generate Seats'}
                        </button>
                      )}
                      {busForm.seats.length > 0 && (
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-2">Reserve Seats (optional)</label>
                          <div className="relative">
                            <input
                              type="text"
                              value={reservedInput}
                              onChange={handleReservedChange}
                              placeholder="e.g., 1, 3, 5-10"
                              className="w-full px-3 py-2.5 border border-gray-200 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-sm pr-10"
                              disabled={loading}
                            />
                            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                              <AlertTriangle className="w-4 h-4 text-gray-400" />
                            </div>
                          </div>
                          <p className="text-xs text-gray-500 mt-2">Enter comma-separated seat numbers to reserve (e.g., 1,3,5). Reserved seats will be unavailable for user booking.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {showEditBus && busForm.seats.length === 0 && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      <label className="text-sm font-medium text-gray-700">No seats to update</label>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">Use the generate seats option in add mode or update individual seats separately.</p>
                    <button
                      type="button"
                      onClick={() => {
                        showMessage('info', 'Use the generate seats option in add mode or update individual seats separately');
                      }}
                      className="w-full px-3 py-2.5 border border-yellow-300 text-yellow-700 rounded-md hover:bg-yellow-50 transition-colors font-medium flex items-center justify-center gap-2 text-sm"
                    >
                      <Edit2 className="w-4 h-4" />
                      Update Seats Separately
                    </button>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddBus(false);
                      setShowEditBus(false);
                      setEditingBus(null);
                      resetBusForm();
                    }}
                    className="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex-1 text-sm"
                    disabled={loading}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={showAddBus ? handleAddBus : handleUpdateBus}
                    disabled={loading || (showAddBus && busForm.seats.length === 0)}
                    className="px-4 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-1 text-sm"
                  >
                    {loading ? (showAddBus ? 'Adding...' : 'Updating...') : (showAddBus ? 'Add Bus' : 'Update Bus')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}