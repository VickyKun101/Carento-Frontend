"use client";

import Image from "next/image";
import Link from "next/link";
import { 
  Car, 
  ShieldCheck, 
  Clock, 
  Award, 
  Users, 
  Sparkles,
  ArrowRight
} from "lucide-react";

export default function AboutPage() {
  const stats = [
    { label: "Vehicles in Fleet", value: "250+" },
    { label: "Happy Customers", value: "15,000+" },
    { label: "Verified Dealers", value: "40+" },
    { label: "Cities Covered", value: "12" },
  ];

  const values = [
    {
      icon: <ShieldCheck className="text-green-600" size={28} />,
      title: "Verified & Safe Fleet",
      description: "Every car in our network undergoes rigorous multi-point safety checks before every single rental.",
    },
    {
      icon: <Clock className="text-green-600" size={28} />,
      title: "Seamless Booking",
      description: "Reserve your dream ride in under two minutes with instant confirmation and zero hidden fees.",
    },
    {
      icon: <Award className="text-green-600" size={28} />,
      title: "Premium Options",
      description: "From eco-friendly sedans to luxury SUVs, we curate vehicles for business, leisure, and special events.",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* HERO SECTION */}
        <section className="text-center space-y-4 max-w-3xl mx-auto pt-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-200 text-green-700 text-xs font-semibold uppercase tracking-wider">
            <Sparkles size={14} /> Driven By Quality
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Redefining Car Rental Comfort & Convenience
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            At <span className="font-semibold text-slate-900">Carento</span>, we eliminate the hassle of traditional rentals by connecting you with top-tier vehicles, verified dealers, and transparent daily rates.
          </p>
        </section>

        {/* STATS STRIP */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <p className="text-3xl sm:text-4xl font-extrabold text-green-600">{stat.value}</p>
              <p className="text-xs sm:text-sm font-medium text-slate-500">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* OUR STORY SECTION */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 sm:p-10 rounded-2xl border border-slate-200 shadow-sm">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Our Mission
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Founded with a commitment to reliability and modern convenience, Carento bridges the gap between vehicle owners, dealers, and riders seeking flexible mobility.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Whether you need a sleek luxury sedan for executive travel, an SUV for family trips, or a dependable vehicle for daily errands, Carento delivers smooth journeys with total peace of mind.
            </p>
            <div className="pt-2">
              <Link
                href="/cars"
                className="inline-flex items-center gap-2 px-5 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl text-sm transition-all shadow-md shadow-green-600/20"
              >
                Explore Fleet <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
            <Image
              src="https://images.unsplash.com/photo-1547744152-14d985cb937f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
              alt="Carento fleet line"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </section>

        {/* CORE VALUES */}
        <section className="space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Why Choose Carento?</h2>
            <p className="text-sm text-slate-500">Built around simplicity, trust, and speed.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 hover:border-green-300 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="font-bold text-slate-900 text-base">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA CARD */}
        <section className="bg-slate-900 text-white rounded-2xl p-8 sm:p-12 text-center space-y-5 relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Ready to hit the road?</h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Find the perfect car for your next journey in just a few clicks.
            </p>
            <div className="pt-2">
              <Link
                href="/vehicles"
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl text-sm transition-all shadow-lg shadow-green-600/30">
                Browse Available Cars
              </Link>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}