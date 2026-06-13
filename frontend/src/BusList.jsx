// src/BusList.jsx (Fixed: Added local state for noBusOnDate, ensured className, error handling)
import React, { useState, useEffect } from 'react';
import { Bus, MapPin, Calendar, Clock, Users, ArrowRight, X, AlertTriangle, IndianRupee } from 'lucide-react';

const API_URL = `${import.meta.env.VITE_BACKEND_URL}` ;


export default function BusList({ searchParams, onSelectBus, setNoBusOnDate }) {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [noBusOnDateLocal, setNoBusOnDateLocal] = useState(false); // Local state for label

  useEffect(() => {
    fetchBuses();
  }, [searchParams]);

  const fetchBuses = async () => {
    if (!searchParams.from || !searchParams.to) {
      setBuses([]);
      setLoading(false);
      setNoBusOnDateLocal(false);
      if (setNoBusOnDate) setNoBusOnDate(false);
      return;
    }
    setLoading(true);
    setError(null);
    setNoBusOnDateLocal(false);
    if (setNoBusOnDate) setNoBusOnDate(false);
    try {
      // First try exact match with date
      let query = new URLSearchParams({ from: searchParams.from, to: searchParams.to });
      if (searchParams.date) query.append('date', searchParams.date);
      let url = `${API_URL}/user/buses?${query}`;
      let res = await fetch(url);
      let data = await res.json();
      let exactBuses = data.success ? data.buses || [] : [];

      // If no exact buses, try without date (for route match)
      if (exactBuses.length === 0 && searchParams.date) {
        setNoBusOnDateLocal(true);
        if (setNoBusOnDate) setNoBusOnDate(true);
        query.delete('date');
        url = `${API_URL}/user/buses?${query}`;
        res = await fetch(url);
        data = await res.json();
        exactBuses = data.success ? data.buses || [] : [];
      }

      setBuses(exactBuses);
    } catch (err) {
      console.error('Error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

 if (loading)
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-gray-600 mt-4 animate-pulse">Loading buses...</p>
    </div>
  );

  if (error) return (
    <div className="text-center py-12 bg-red-50 border border-red-200 rounded-lg p-6">
      <X className="w-12 h-12 text-red-400 mx-auto mb-3" />
      <p className="text-red-600 text-lg font-medium">{error}</p>
      <button onClick={fetchBuses} className="mt-4 bg-red-600 text-white px-6 py-2 rounded-md hover:bg-red-700">Retry</button>
    </div>
  );

  return (
    <div className="space-y-4">
      {noBusOnDateLocal && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-yellow-600" />
          <span className="text-yellow-800 text-sm">No buses on this date, but this route has buses on other days.</span>
        </div>
      )}
      {buses.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
          <Bus className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600 text-lg font-medium">No buses found</p>
          <p className="text-gray-500 text-sm mt-1">Try adjusting your search</p>
        </div>
      ) : (
        buses.map(bus => (
          <div key={bus._id} className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer" onClick={() => onSelectBus(bus._id)}>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{bus.busNumber}</h3>
                    <span className="px-2.5 py-0.5 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      {bus.seats?.filter(s => !s.isBooked).length || 0} seats available
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-green-500" />
                      <span className="font-medium">{bus.from}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-red-500" />
                      <span className="font-medium">{bus.to}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600"><Calendar className="w-4 h-4" /> {bus.date}</div>
                    <div className="flex items-center gap-2 text-sm text-gray-600"><Clock className="w-4 h-4" />Departure {bus.departureTime}</div>
                    <div className="flex items-center gap-2 text-sm text-gray-600"><Clock className="w-4 h-4 text-gray-500" />Arrival {bus.arrivalTime}</div>
                    <div className="flex items-center gap-2 text-sm text-gray-600"><IndianRupee className="w-4 h-4" /> Price ${Math.min(...(bus.seats || []).map(s => s.price)) || 0}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}