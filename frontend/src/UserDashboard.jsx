// src/UserDashboard.jsx (Minor Fix: Pass noBusOnDate prop if needed, but local state in BusList handles it)
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bus, Search, X, Check } from 'lucide-react';
import BusList from './BusList';
import UserBooking from './UserBooking';

const API_URL = `${import.meta.env.VITE_BACKEND_URL}`;

export default function UserDashboard() {
  const [searchParams] = useSearchParams();
  const [activeView, setActiveView] = useState('search');
  const [selectedBus, setSelectedBus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [formData, setFormData] = useState({ from: '', to: '', date: '' });
  const [noBusOnDate, setNoBusOnDate] = useState(false); // Parent state if needed

  useEffect(() => {
    const from = searchParams.get('from') || '';
    const to = searchParams.get('to') || '';
    const date = searchParams.get('date') || '';
    if (from || to || date) {
      setFormData({ from, to, date });
      if (from && to && date) handleSearch({ from, to, date });
    }
  }, [searchParams]);

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleSearch = async (params) => {
    setFormData(params);
    setActiveView('search');
  };

  const handleSelectBus = async (busId) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/user/bus/${busId}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data.success) {
        setSelectedBus(data.bus);
        setActiveView('booking');
      } else showMessage('error', data.message);
    } catch (err) {
      showMessage('error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToSearch = () => {
    setSelectedBus(null);
    setActiveView('search');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      

      {message.text && (
        <div className="max-w-7xl mx-auto px-4 mt-4">
          <div className={`p-3 rounded-md flex items-center gap-2 shadow-sm ${message.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
            {message.type === 'success' ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            {message.text}
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 py-6">
        {loading && activeView === 'booking' && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-3"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        )}

        {activeView === 'search' && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Search className="w-5 h-5" />
              Find Your Bus
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">From</label>
                <input
                  type="text"
                  placeholder="Starting city"
                  value={formData.from}
                  onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                <input
                  type="text"
                  placeholder="Destination"
                  value={formData.to}
                  onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
            </div>
            <button
              onClick={() => handleSearch(formData)}
              className="mt-4 w-full md:w-auto bg-green-600 text-white px-6 py-2.5 rounded-md font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              Search Buses
            </button>
          </div>
        )}

        {activeView === 'search' && <BusList searchParams={formData} onSelectBus={handleSelectBus} setNoBusOnDate={setNoBusOnDate} />}

        {activeView === 'booking' && selectedBus && (
          <UserBooking bus={selectedBus} loading={loading} onBack={handleBackToSearch} showMessage={showMessage} />
        )}
      </main>
    </div>
  );
}