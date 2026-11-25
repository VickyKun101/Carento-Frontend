"use client";

import {
  FaEnvelope, 
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

export default function DealersPage() {
  const dealers = [
    {
      name: "Opel Manchester",
      address: "123 Kingsway Strandeif, Manchester, M19 2XS",
      logo: "/dealers/opel.png",
      vehicles: "180 Vehicles",
    },
    {
      name: "BMW Birmingham",
      address: "45 Solihull Road, Birmingham, B91 2DA",
      logo: "/dealers/bmw.png",
      vehicles: "180 Vehicles",
    },
    {
      name: "Toyota London",
      address: "78 High Street Nomawal, London, E1 6RL",
      logo: "/dealers/toyota.png",
      vehicles: "180 Vehicles",
    },
    {
      name: "Ford Glasgow",
      address: "15 Buchanan Street, Glasgow, G1 3HL",
      logo: "/dealers/ford.png",
      vehicles: "180 Vehicles",
    },
    {
      name: "Volkswagen Leeds",
      address: "230 block 90 Kirkstall Road, Leeds, LS3 1HS",
      logo: "/dealers/volkswagen.png",
      vehicles: "180 Vehicles",
    },
    {
      name: "Honda Edinburgh",
      address: "62 Princes Street, Edinburgh, EH2 4AD",
      logo: "/dealers/honda.png",
      vehicles: "180 Vehicles",
    },
    {
      name: "Nissan Bristol",
      address: "11 Clifton Down Road, Bristol, BS8 4AB",
      logo: "/dealers/nissan.png",
      vehicles: "180 Vehicles",
    },
    {
      name: "Kia Liverpool",
      address: "29 Hope Street, Liverpool, L1 9BX",
      logo: "/dealers/kia.png",
      vehicles: "180 Vehicles",
    },
    {
      name: "Peugeot Sheffield",
      address: "Block 123 / 90 Kirkstall Road, Leeds, LS3 1HS",
      logo: "/dealers/peugeot.png",
      vehicles: "180 Vehicles",
    },
  ];

  return (
    <main className="bg-[#121212] text-white min-h-screen pt-28 pb-16 px-6 md:px-12">
      <section className="relative min-h-[400px] md:min-h[500px] bg-cover bg-center bg-no-repeat flex items-center"
      style={{backgroundImage:"linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.2)), url('/dealers/new-bg.png')"}}>
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Dealer Listing
            </h1>
            <p className="text-lg md:text-2xl text-graay-300">
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Our Vehicle Fleet
            </h1>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              Turning dreams into reality with versatile vehicles.
            </p>
          </div>
          <button className="bg-green-400 hover:bg-green-500 text-black font-semibold px-5 py-3 rounded-lg flex items-center gap-2 self-start sm:self-auto transition">
            Become a renter <FaArrowRight className="text-sm" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {dealers.map((dealer, index) => (
            <div
              key={index}
              className="bg-[#181818] border border-[#262626] rounded-xl p-6 flex flex-col justify-between hover:border-gray-700 transition">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0">
                    <img
                      src={dealer.logo}
                      alt={dealer.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-wide">
                    {dealer.name}
                  </h3>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {dealer.address}
                </p>
              </div>
              <div>
                <span className="inline-block bg-[#222222] text-gray-300 text-xs font-medium px-4 py-1.5 rounded-full border border-[#2e2e2e]">
                  {dealer.vehicles}
                </span>
              </div>
            </div>
          ))}
        </div>

            <section className="bg-[#151515] text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="inline-block bg-[#8ba9a9] text-black px-5 py-3 rounded-xl text-sm font-medium mb-8">
              Our Mission
            </span>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-8">
              Sell your car at a fair price.
              <br />
              Get started with us today.
            </h2>
            <p className="text-gray-300 text-base md:text-lg leading-7 max-w-xl mb-8">
              Our mission is to make car rental easy, accessible, and
              affordable for everyone. We believe that renting a car should
              be a hassle-free experience, and we're dedicated to ensuring
              that every customer finds the perfect vehicle for their
              journey.
            </p>
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <FaCheckCircle
                  className="text-green-200 flex-shrink-0"
                  size={26}
                />
                <span className="text-white text-sm md:text-base">
                  Explore a wide range of flexible rental options to suit
                  your needs
                </span>
              </div>
              <div className="flex items-center gap-3">
                <FaCheckCircle
                  className="text-green-200 flex-shrink-0"
                  size={26}
                />
                <span className="text-white text-sm md:text-base">
                  Comprehensive insurance coverage for complete peace of
                  mind
                </span>
              </div>
              <div className="flex items-center gap-3">
                <FaCheckCircle
                  className="text-green-200 flex-shrink-0"
                  size={26}
                />
                <span className="text-white text-sm md:text-base">
                  24/7 customer support for assistance anytime, anywhere
                 Get quality service deserving of your investment by patronizing our products
                </span>
              </div>
            </div>
            <button
              className="mt-8 bg-green-400 hover:bg-green-500 text-black
              font-bold px-7 py-3.5 rounded-lg flex items-center gap-3
              transition duration-300 hover:scale-105">
              Get Started Now
              <FaArrowRight size={14} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <img
              src="/dealers/mission-1.jpg"
              alt=""
              className="w-full h-[250px] md:h-[300px] object-cover rounded-xl"
            />
            <img
              src="/dealers/mission-2.jpg"
              alt=""
              className="w-full h-[250px] md:h-[300px] object-cover rounded-xl"
            />
            <img
              src="/dealers/mission-3.jpg"
              alt=""
              className="w-full h-[250px] md:h-[300px] object-cover rounded-xl"
            />
            <img
              src="/dealers/mission-4.jpg"
              alt=""
              className="w-full h-[250px] md:h-[300px] object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 border-t border-b border-[#262626] py-20 mb-16 text-center bg-[#71908c] items-center justify-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white">45+</h3>
            <p className="mt-2 text-white text-sm font-medium font-bold">
              Global<br />Branches
            </p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white">29K</h3>
            <p className="mt-2 text-white text-sm font-medium font-bold">
              Destinations<br />Collaboration
            </p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white">20+</h3>
            <p className="mt-2 text-white text-sm font-medium font-bold">
              Years<br />Experience
            </p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white">168K</h3>
            <p className="mt-2 text-white text-sm font-medium font-bold">
              Happy<br />Customers
            </p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-bold text-white">15M</h3>
            <p className="mt-2 text-white text-sm font-medium font-bold">
            User<br />Account
            </p>
          </div>
        </div>

        <div className="bg-[#181818] border border-[#262626] rounded-2xl p-8 md:p-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold leading-tight max-w-lg">
                Subscribe to see secret deals prices
                <br />
                drop the moment you sign up!
              </h2>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
            >
              <div className="relative w-full sm:w-[320px]">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-[#121212] border border-[#303030] rounded-lg py-3.5 pl-11 pr-4 text-white placeholder:text-gray-500 outline-none focus:border-green-400 transition"
                />
              </div>
              <button
                type="submit"
                className="bg-green-400 hover:bg-green-500 text-black font-bold px-7 py-3.5 rounded-lg transition duration-300">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}