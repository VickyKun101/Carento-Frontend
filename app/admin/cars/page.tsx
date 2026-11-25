// app/admin/cars/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Car as CarIcon, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  X,
  Filter,
  DollarSign
} from "lucide-react";
import { toast } from "react-toastify";

import { Car, CarFormData, CarStatus } from "@/types/car";
import { initialCars } from "@/data/mockCars";

export default function AdminCarsPage() {
  const [cars, setCars] = useState<Car[]>(initialCars);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [deleteCarId, setDeleteCarId] = useState<string | null>(null);

  // Form State
  const initialFormState: CarFormData = {
    name: "",
    brand: "",
    model: "",
    year: new Date().getFullYear(),
    licensePlate: "",
    category: "Sedan",
    pricePerDay: 0,
    status: "available",
    transmission: "automatic",
    fuelType: "petrol",
    seats: 5,
    mileage: 0,
    imageUrl: "",
    featured: false,
  };

  const [formData, setFormData] = useState<CarFormData>(initialFormState);

  // Stats Calculations
  const totalCars = cars.length;
  const availableCars = cars.filter((c) => c.status === "available").length;
  const rentedCars = cars.filter((c) => c.status === "rented").length;
  const maintenanceCars = cars.filter((c) => c.status === "maintenance").length;

  // Search and Filter logic
  const filteredCars = cars.filter((car) => {
    const matchesSearch =
      car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.licensePlate.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || car.category === selectedCategory;

    const matchesStatus =
      selectedStatus === "All" || car.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Open Modal for Create or Edit
  const handleOpenModal = (car?: Car) => {
    if (car) {
      setEditingCar(car);
      setFormData({
        name: car.name,
        brand: car.brand,
        model: car.model,
        year: car.year,
        licensePlate: car.licensePlate,
        category: car.category,
        pricePerDay: car.pricePerDay,
        status: car.status,
        transmission: car.transmission,
        fuelType: car.fuelType,
        seats: car.seats,
        mileage: car.mileage,
        imageUrl: car.imageUrl,
        featured: car.featured || false,
      });
    } else {
      setEditingCar(null);
      setFormData(initialFormState);
    }
    setIsModalOpen(true);
  };

  // Submit Handler for Add & Update
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.brand ||
      !formData.licensePlate ||
      !formData.pricePerDay
    ) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (editingCar) {
      // Update existing car
      setCars((prev) =>
        prev.map((c) => (c.id === editingCar.id ? { ...c, ...formData } : c))
      );
      toast.success("Vehicle updated successfully");
    } else {
      // Create new car
      const newCar: Car = {
        ...formData,
        id: `car-${Date.now()}`,
        createdAt: new Date().toISOString().split("T")[0],
      };
      setCars((prev) => [newCar, ...prev]);
      toast.success("New vehicle added successfully");
    }

    setIsModalOpen(false);
  };

  // Delete Handler
  const handleDelete = () => {
    if (!deleteCarId) return;
    setCars((prev) => prev.filter((c) => c.id !== deleteCarId));
    setDeleteCarId(null);
    toast.success("Vehicle removed successfully");
  };

  // Status Badge Rendering Helper
  const getStatusBadge = (status: CarStatus) => {
    switch (status) {
      case "available":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 size={12} /> Available
          </span>
        );
      case "rented":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
            <Clock size={12} /> Rented
          </span>
        );
      case "maintenance":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
            <AlertTriangle size={12} /> Maintenance
          </span>
        );
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Car Fleet Inventory</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage rental cars, update pricing, availability, and vehicle details.
          </p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-semibold transition-all shadow-sm hover:shadow">
          <Plus size={18} /> Add New Vehicle
        </button>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Fleet</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{totalCars}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
            <CarIcon size={22} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Available</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">{availableCars}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <CheckCircle2 size={22} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">On Rent</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{rentedCars}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <Clock size={22} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">In Maintenance</p>
            <p className="text-2xl font-bold text-amber-600 mt-1">{maintenanceCars}</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
            <AlertTriangle size={22} />
          </div>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-4 justify-between">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search by name, brand, or plate..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:border-green-500 focus:bg-white transition-all"
          />
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          
          <div className="flex items-center gap-2 w-full md:w-auto">
            <Filter size={16} className="text-slate-400 hidden sm:inline-block" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full md:w-auto px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none focus:border-green-500"
            >
              <option value="All">All Categories</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Luxury">Luxury</option>
              <option value="Sports">Sports</option>
              <option value="Hatchback">Hatchback</option>
            </select>
          </div>

          {/* Status Filter */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full md:w-auto px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none focus:border-green-500"
          >
            <option value="All">All Statuses</option>
            <option value="available">Available</option>
            <option value="rented">Rented</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      {/* Fleet Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Vehicle</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Plate No.</th>
                <th className="py-3.5 px-4">Daily Rate</th>
                <th className="py-3.5 px-4">Specs</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {filteredCars.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-400 font-medium">
                    No vehicles found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredCars.map((car) => (
                  <tr key={car.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* Car Image and Name */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-14 h-10 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 flex-shrink-0">
                           {car.imageUrl ? (
                            <Image
                              src={car.imageUrl}
                              alt={car.name}
                              fill
                              className="object-cover"
                              sizes="56px"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-300">
                              <CarIcon size={20} />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{car.name}</p>
                          <p className="text-xs text-slate-400">{car.year} • {car.brand}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-medium text-slate-600">{car.category}</td>
                    <td className="py-3 px-4 font-mono text-xs uppercase text-slate-500">{car.licensePlate}</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      ₦{car.pricePerDay.toLocaleString()}<span className="text-xs text-slate-400 font-normal">/day</span>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-500">
                      <p className="capitalize">{car.transmission} • {car.fuelType}</p>
                      <p>{car.seats} Seats • {car.mileage.toLocaleString()} km</p>
                    </td>
                    <td className="py-3 px-4">{getStatusBadge(car.status)}</td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenModal(car)}
                          className="p-1.5 text-slate-500 hover:text-green-600 hover:bg-slate-100 rounded-lg transition-colors"
                          title="Edit vehicle"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => setDeleteCarId(car.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete vehicle"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE / EDIT CAR MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl border border-slate-200 overflow-hidden my-8">
            <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-lg font-bold text-slate-900">
                {editingCar ? "Edit Vehicle Details" : "Add New Vehicle"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Vehicle Name */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Vehicle Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Toyota Camry 2023"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none"
                  />
                </div>

                {/* Brand */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Brand / Make *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Toyota"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none"
                  />
                </div>

                {/* Model */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Model *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Camry"
                    value={formData.model}
                    onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none"
                  />
                </div>

                {/* Year */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Manufacture Year *</label>
                  <input
                    type="number"
                    required
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none text-black"
                  />
                </div>

                {/* License Plate */}
                <div>
                  <label className="block text-xs font-semibold text-black-600 mb-1">License Plate Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. LAG-123-XY"
                    value={formData.licensePlate}
                    onChange={(e) => setFormData({ ...formData, licensePlate: e.target.value })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none uppercase font-mono"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none">
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Sports">Sports</option>
                    <option value="Hatchback">Hatchback</option>
                  </select>
                </div>

                {/* Daily Rate */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Price Per Day (₦) *</label>
                  <input
                    type="number"
                    required
                    placeholder="45000"
                    value={formData.pricePerDay || ""}
                    onChange={(e) => setFormData({ ...formData, pricePerDay: Number(e.target.value) })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Status *</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as CarStatus })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none">
                    <option value="available">Available</option>
                    <option value="rented">Rented</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>

                {/* Transmission */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Transmission</label>
                  <select
                    value={formData.transmission}
                    onChange={(e) => setFormData({ ...formData, transmission: e.target.value as any })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none">
                    <option value="automatic">Automatic</option>
                    <option value="manual">Manual</option>
                  </select>
                </div>

                {/* Fuel Type */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Fuel Type</label>
                  <select
                    value={formData.fuelType}
                    onChange={(e) => setFormData({ ...formData, fuelType: e.target.value as any })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none">
                    <option value="petrol">Petrol</option>
                    <option value="diesel">Diesel</option>
                    <option value="electric">Electric</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>

                {/* Seats */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Number of Seats</label>
                  <input
                    type="number"
                    value={formData.seats}
                    onChange={(e) => setFormData({ ...formData, seats: Number(e.target.value) })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none"
                  />
                </div>

                {/* Mileage */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Mileage (km)</label>
                  <input
                    type="number"
                    value={formData.mileage}
                    onChange={(e) => setFormData({ ...formData, mileage: Number(e.target.value) })}
                    className="w-full h-10 text-black px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none"
                  />
                </div>
              </div>
              {/* Image URL */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:border-green-500 outline-none"
                />
              </div>

              {/* Featured Toggle */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="h-4 w-4 text-green-600 rounded border-slate-300 accent-green-600"
                />
                <label htmlFor="featured" className="text-xs font-medium text-slate-700 cursor-pointer">
                  Feature this vehicle on homepage
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl text-sm transition-all shadow-sm">
                  {editingCar ? "Save Changes" : "Add Vehicle"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteCarId && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-slate-200 text-center space-y-4">
            <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto">
              <Trash2 size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Delete Vehicle?</h3>
            <p className="text-sm text-slate-500">
              Are you sure you want to remove this car from your fleet? This action cannot be undone.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setDeleteCarId(null)}
                className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition-colors">
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl text-sm transition-colors shadow-sm">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

