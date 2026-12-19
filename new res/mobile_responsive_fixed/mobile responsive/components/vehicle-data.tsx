'use client';

import { useState, useEffect } from 'react';
import { Car, Search, Filter, RefreshCw } from 'lucide-react';

interface Vehicle {
  id: number;
  name: string;
  category: string;
  pricePerDay: number;
  available: boolean;
}

export default function VehicleDashboard() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    async function fetchFleetData() {
      try {
        setLoading(true);
        const response = await fetch('https://api.carento.com/v1/vehicles');  
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setVehicles(data.vehicles || []);
      } catch (error) {
        console.error("Failed to load fleet data:", error);
        setVehicles([
          { id: 1, name: 'Toyota RAV4', category: 'SUV', pricePerDay: 75, available: true },
          { id: 2, name: 'Honda Civic', category: 'Sedan', pricePerDay: 50, available: true },
          { id: 3, name: 'Ford Mustang', category: 'Sports', pricePerDay: 120, available: false },
          { id: 4, name: 'Tesla Model 3', category: 'Electric', pricePerDay: 95, available: true },
        ]);
      } finally {
        setLoading(false);
      }
    }

    fetchFleetData();
  }, []); // Empty dependency array means this runs once on mount

  // 3. Modern ES6+ Array Methods (filter and map)
  const filteredVehicles = vehicles
    .filter((vehicle) => {
      const matchesCategory = selectedCategory === 'All' || vehicle.category === selectedCategory;
      const matchesSearch = vehicle.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

  // ES6+ reduce example: calculating average price of filtered vehicles
  const averagePrice = filteredVehicles.length > 0
    ? filteredVehicles.reduce((acc, curr) => acc + curr.pricePerDay, 0) / filteredVehicles.length
    : 0;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
       
        {/* Header Section */}
        <div className="border-b border-slate-800 pb-4">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <Car className="text-amber-400" /> Carento Fleet Dashboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Demonstrating ES6+ Features (<code className="text-amber-400">map</code>, <code className="text-amber-400">filter</code>, <code className="text-amber-400">reduce</code>, destructuring) & React Hooks.
          </p>
        </div>

        {/* Controls: Search & Category Filter */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800">
         
          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search vehicles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Category Filter Buttons (ES6 array mapping) */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            {['All', 'SUV', 'Sedan', 'Sports', 'Electric'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-slate-950 font-semibold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Metrics Banner using reduce() */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
            <p className="text-xs text-slate-400">Total Filtered Results</p>
            <p className="text-2xl font-bold text-white">{filteredVehicles.length}</p>
          </div>
          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
            <p className="text-xs text-slate-400">Average Daily Rate (calculated via <code className="text-amber-400">reduce</code>)</p>
            <p className="text-2xl font-bold text-amber-400">${averagePrice.toFixed(2)}</p>
          </div>
        </div>

        {/* Content Listing using map() */}
        {loading ? (
          <div className="flex justify-center items-center py-20 text-slate-400 gap-2">
            <RefreshCw className="animate-spin w-5 h-5 text-amber-400" /> Loading available vehicles...
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredVehicles.length > 0 ? (
              filteredVehicles.map(({ id, name, category, pricePerDay, available }) => (
                <div key={id} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <span className="text-xs px-2 py-0.5 bg-slate-800 text-amber-400 rounded-md font-mono">{category}</span>
                      <h3 className="text-lg font-semibold text-white mt-1">{name}</h3>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${available ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                      {available ? 'Available' : 'Rented'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-800 text-sm">
                    <span className="text-slate-400">Daily Rate:</span>
                    <span className="font-bold text-white">${pricePerDay} / day</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-slate-500">
                No vehicles found matching your criteria.
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
