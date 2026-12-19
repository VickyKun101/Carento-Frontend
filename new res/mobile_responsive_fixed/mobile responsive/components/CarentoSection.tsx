
"use client";

import { useState } from "react";
import {
  MapPin,
  ClipboardList,
  CarFront,
  KeyRound,
  ArrowRight,
  ArrowLeft,
  Gauge,
  Settings,
  Fuel,
  Users,
  Star,
  CalendarDays,
  Clock3,
  MessageCircle,
  CheckCircle2,
  Plus,
  Mail,
  Smartphone,
} from "lucide-react";

const GREEN = "#70F075";

// Replace these paths with the image paths in your public folder.
const images = {
  loanBackground: "/images/loan-background.jpg",
  cars: [
    "/images/car-1.png",
    "/images/car-2.png",
    "/images/car-3.png",
    "/images/car-4.png",
    "/images/car-5.jpg",
    "/images/car-6.jpg",
  ],
  selling: [
    "/images/selling-1.jpg",
    "/images/selling-2.jpg",
    "/images/selling-3.jpg",
    "/images/selling-4.jpg",
    "/images/selling-5.jpg",
  ],
  events: ["/images/event-1.jpg",
   "/images/event-2.jpg"],
  appBackground: "/images/audi.png",
  appCars: "/images/app-cars.png",
  users: ["/images/user-1.jpg", "/images/user-2.jpg", "/images/user-3.jpg"],
};

const steps = [
  {
    icon: MapPin,
    title: "Choose a Location",
    description:
      "Select the ideal destination to begin your journey with ease.",
  },
  {
    icon: ClipboardList,
    title: "Choose Your Vehicle",
    description:
      "Browse our fleet and find the perfect car for your needs.",
  },
  {
    icon: CarFront,
    title: "Verification",
    description:
      "Review your information and confirm your booking.",
  },
  {
    icon: KeyRound,
    title: "Begin Your Journey",
    description:
      "Start your adventure with confidence and ease.",
  },
];

const cars = [
  {
    name: "Volkswagen Golf GTD",
    location: "Manchester, England",
    price: 650.25,
    image: images.cars[0],
    rating: "4.85",
    reviews: "737 reviews",
    mileage: "29,500 miles",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: "7 seats",
  },
  {
    name: "Volvo S60 D4 R-Design",
    location: "New South Wales, Australia",
    price: 520.50,
    image: images.cars[1],
    rating: "4.90",
    reviews: "672 reviews",
    mileage: "25,100 miles",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: "7 seats",
  },
  {
    name: "Jaguar XE 2.0d R-Sport",
    location: "Manchester, England",
    price: 498.25,
    image: images.cars[2],
    rating: "4.85",
    reviews: "692 reviews",
    mileage: "26,600 miles",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: "7 seats",
  },
  {
    name: "Lexus IS 300h F Sport",
    location: "Manchester, England",
    price: 562.50,
    image: images.cars[3],
    rating: "4.72",
    reviews: "755 reviews",
    mileage: "25,100 miles",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: "7 seats",
  },
  {
    name: "Subaru Impreza WRX STI",
    location: "Manchester, England",
    price: 575.00,
    image: images.cars[4],
    rating: "4.81",
    reviews: "881 reviews",
    mileage: "24,200 miles",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: "7 seats",
  },
  {
    name: "Mini Cooper S Hardrop",
    location: "Manchester, England",
    price: 625.00,
    image: images.cars[5],
    rating: "4.75",
    reviews: "812 reviews",
    mileage: "27,500 miles",
    transmission: "Automatic",
    fuel: "Diesel",
    seats: "7 seats",
  },
];

const events = [
  {
    category: "Trend",
    title: "2025 BMW 5 Series Review: A balanced luxury sedan",
    image: images.events[0],
    author: "Michael Richards",
    avatar: "/images/author-1.jpg",
  },
  {
    category: "Discovery",
    title: "2025 Ruf Rodeo is ready to wrangle some rough roads",
    image: images.events[1],
    author: "David James",
    avatar: "/images/author-2.jpg",
  },
];

function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm leading-6 text-[#888] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function HowItWorks() {
  return (
    <section className="border-t border-[#292929] bg-[#171717] px-5 py-14 sm:py-24">
      <div className="mx-auto max-w-5xl w-full">
        <div className="text-center">
          <p className="text-sm font-medium tracking-widest text-[#777]">
            HOW IT WORKS
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl text-2xl font-bold leading-tight sm:text-5xl w-full lg:text-6xl">
            Presenting Your New Go-To Car
            <br className="hidden sm:block" /> Rental Experience
          </h1>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 sm:gap-y-20 md:mt-20">
          {steps.map(({ icon: Icon, title, description }) => (
            <div key={title} className="text-center">
              <Icon
                size={52}
                strokeWidth={1.6}
                className="mx-auto mb-5 text-white"
              />
              <h3 className="text-xl font-semibold sm:text-2xl">
                {title}
              </h3>
              <p className="mx-auto mt-4 max-w-md text-base leading-7 text-[#858585] sm:text-lg">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LoanCalculator() {
  const [price, setPrice] = useState("20000");
  const [rate, setRate] = useState("5");
  const [term, setTerm] = useState("12");
  const [downPayment, setDownPayment] = useState("12000");

  const vehiclePrice = Math.max(0, Number(price) || 0);
  const down = Math.min(
    vehiclePrice,
    Math.max(0, Number(downPayment) || 0)
  );
  const financed = vehiclePrice - down;
  const months = Math.max(1, Number(term) || 1);
  const monthlyRate = Math.max(0, Number(rate) || 0) / 100 / 12;

  const monthlyPayment =
    monthlyRate === 0
      ? financed / months
      : (financed * monthlyRate) /
        (1 - Math.pow(1 + monthlyRate, -months));

  const money = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(amount);

  return (
    <section
      className="relative overflow-hidden bg-cover bg-center px-5 py-14 sm:py-24"
      style={{
        backgroundImage: `linear-gradient(rgba(13,15,16,.65),rgba(13,15,16,.78)),url('${images.loanBackground}')`,
      }}>
      <div className="relative z-10 mx-auto max-w-4xl">
        <h2 className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
          Want to Calculate Your Car Payment?
        </h2>
        <p className="mt-2 max-w-3xl text-base leading-7 text-white/80">
          Match with up to 4 lenders to get the lowest rate available
          with no markups, no fees, and no obligations.
        </p>

        <div className="mt-8 rounded-xl border border-white/5 bg-[#191919] p-4 shadow-2xl sm:p-9 md:p-12">
          <h3 className="text-2xl font-bold sm:text-3xl">
            Car Loan Calculator
          </h3>
          <p className="mt-3 text-sm text-[#777]">
            Estimate your monthly auto loan payments with this calculator.
          </p>

          <form
            className="mt-8 space-y-5"
            onSubmit={(event) => event.preventDefault()}>
            {[
              {
                label: "Price of vehicle",
                value: price,
                setValue: setPrice,
                placeholder: "$20,000",
                min: 0,
                step: 100,
              },
              {
                label: "Interest rate",
                value: rate,
                setValue: setRate,
                placeholder: "5%",
                min: 0,
                step: 0.1,
              },
              {
                label: "Terms",
                value: term,
                setValue: setTerm,
                placeholder: "12 months",
                min: 1,
                step: 1,
              },
              {
                label: "Down payment",
                value: downPayment,
                setValue: setDownPayment,
                placeholder: "$12,000",
                min: 0,
                step: 100,
              },
            ].map((field) => (
              <div key={field.label}>
                <label className="mb-2 block text-sm font-medium">
                  {field.label}

                  </label>
                <input
                  type="number"
                  min={field.min}
                  step={field.step}
                  value={field.value}
                  onChange={(event) =>
                    field.setValue(event.target.value)  
                  }
                  placeholder={field.placeholder}
                  className="h-14 w-full rounded-lg border border-[#353535] bg-transparent px-4 text-base outline-none transition focus:border-[#70f075]"
                />
              </div>
            ))}
          </form>

          <div className="mt-8 space-y-3 text-sm font-medium sm:text-base">
            <div className="flex items-center justify-between gap-4">
              <span>Down payment amount</span>
              <span>{money(down)}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Amount financed</span>
              <span>{money(financed)}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span>Monthly payment</span>
              <span style={{ color: GREEN }}>
                {money(monthlyPayment)}
              </span>
            </div>
          </div>

          <a
            href="/apply-for-loan"
            className="mt-8 flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-[#70f075] px-5 font-semibold text-[#171717] transition hover:bg-[#5fe765]"
          >
            Apply for a loan <ArrowRight size={21} />
          </a>
          <p className="mt-3 text-xs leading-5 text-[#777]">
            Estimate only. Actual loan terms, fees, and payments may differ.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 py-12 sm:grid-cols-4 sm:gap-5 sm:py-16">
          {[
            ["45+", "Global Branches"],
            ["29K", "Destinations Collaboration"],
            ["20+", "Years Experience"],
            ["168K", "Happy Customers"],
          ].map(([number, label]) => (
            <div key={label}>
              <p className="text-3xl font-bold sm:text-5xl">{number}</p>
              <p className="mt-2 sm:mt-3 max-w-32 text-sm sm:text-base font-semibold leading-6 sm:leading-7">
                {label}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[#333] bg-[#191919] p-5 sm:p-7">
          <div className="flex items-center">
            {images.users.map((image, index) => (
              <img
                key={image}
                src={image}
                alt={`Carento customer ${index + 1}`}
                className={`h-11 w-11 rounded-full border-2 border-[#191919] object-cover ${
                  index ? "-ml-3" : ""
                }`}
              />
            ))}
            <span className="ml-1 flex h-11 w-11 items-center justify-center rounded-full bg-[#70f075] text-black">
              <Plus size={26} />
            </span>
          </div>
          <p className="text-sm text-[#ccc]">
            <strong className="text-white">1684 people</strong> used Carento
            in the last 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}

function FeaturedListings() {
  return (
    <section className="bg-[#171717] px-5 py-14 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SectionHeading
            title="Featured Listings"
            subtitle="Find the perfect ride for any occasion"
          />
          <a
            href="/vehicle"
            className="flex shrink-0 items-center gap-2 rounded-xl bg-[#70f075] px-4 py-3 text-sm font-semibold text-[#171717] transition hover:bg-[#5fe765] sm:px-6">
            View More <ArrowRight size={18} />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {cars.map((car) => (
            <article
              key={car.name}
              className="overflow-hidden rounded-xl bg-[#303030]">
              <div className="relative">
                <img
                  src={car.image}
                  alt={car.name}
                  className="h-56 w-full object-cover sm:h-60"
                />
                <div className="absolute bottom-0 right-4 flex translate-y-1/2 items-center gap-1 rounded-full bg-black px-3 py-2 text-xs">
                  <Star size={14} fill={GREEN} color={GREEN} />
                  <strong>{car.rating}</strong>
                  <span className="text-[#888]">({car.reviews})</span>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-semibold">{car.name}</h3>
                <p className="mt-2 flex items-center gap-2 text-sm text-[#999]">
                  <MapPin size={17} /> {car.location}
                </p>

                <div className="mt-6 sm:mt-10 grid grid-cols-2 gap-x-3 sm:gap-x-4 gap-y-4 sm:gap-y-5 text-sm text-[#ddd]">
                  <div className="flex items-center gap-2">
                    <Gauge size={19} /> {car.mileage}
                  </div>
                  <div className="flex items-center gap-2">
                    <Settings size={19} /> {car.transmission}
                  </div>
                  <div className="flex items-center gap-2">
                    <Fuel size={19} /> {car.fuel}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={19} /> {car.seats}
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between gap-3">
                  <p className="text-xl font-bold">
                    ${car.price.toFixed(2)}
                  </p>
                  <a
                    href="/cars"
                    className="rounded-xl bg-[#202020] px-5 py-3 text-sm font-semibold transition hover:bg-[#151515]">
                    Book Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SellYourCar() {
  return (
    <section className="relative overflow-hidden bg-[#303030] px-5 py-14 sm:py-24">
      <div className="pointer-events-none absolute -bottom-32 -right-48 h-[650px] w-[650px] rounded-full bg-[#426c45] sm:h-[850px] sm:w-[850px]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2 w-full">
        <div>
          <span className="inline-flex rounded-xl bg-white px-5 py-4 text-sm font-semibold text-black">
            Trusted Expertise
          </span>

          <h2 className="mt-8 text-3xl font-bold leading-tight sm:text-4xl">
            Get a great deal for your vehicle sell to us now
          </h2>

          <p className="mt-6 leading-7 text-[#999]">
            Get the best value for your vehicle with our transparent
            and straightforward selling process.
          </p>

          <div className="mt-7 space-y-4 text-sm font-semibold">
            {[
              "Experienced Professionals You Can Trust",
              "Clear and Transparent Pricing. No Hidden Fees",
              "Genuine Spares Parts",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2
                  size={30}
                  fill={GREEN}
                  color={GREEN}
                  className="shrink-0"
                />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <a
            href="/vehicle"
            className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#70f075] px-5 py-3.5 sm:px-6 sm:py-4 font-semibold text-[#171717] transition hover:bg-[#5fe765]">
            Get Started Now <ArrowRight size={20} />
          </a>
        </div>

<div className="grid grid-cols-2 items-center gap-3 sm:gap-4">
          <img
            src={images.selling[0]}
            alt="Customer viewing a vehicle"
            className="h-48 w-full rounded-[32px] object-cover sm:h-80 sm:rounded-[55px]"
          />
          <div className="space-y-3 sm:space-y-4">
            <img
              src={images.selling[1]}
              alt="Customer choosing a car"
              className="h-36 w-full rounded-[28px] object-cover sm:h-52 sm:rounded-[45px]"
            />
            <img
              src={images.selling[2]}
              alt="Customer inside a vehicle"
              className="h-32 w-full rounded-[28px] object-cover sm:h-44 sm:rounded-[45px]"
            />
          </div>
          <img
            src={images.selling[3]}
            alt="Customer enjoying a car"
            className="col-span-1 h-32 w-full rounded-[28px] object-cover sm:h-48 sm:rounded-[45px]"
          />
          <img
            src={images.selling[4]}
            alt="Customer completing a car purchase"
            className="col-span-1 h-32 w-full rounded-[28px] object-cover sm:h-48 sm:rounded-[45px]"
          />
        </div>
      </div>
    </section>
  );
}

function UpcomingEvents() {
  const [activeEvent, setActiveEvent] = useState(0);

  const displayedEvents = [
    events[activeEvent],
    events[(activeEvent + 1) % events.length],
  ];

  return (
    <section className="bg-[#171717] px-5 py-14 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SectionHeading
            title="Upcoming Cars & Events"
            subtitle="Stay ahead with the latest car releases and upcoming events"
          />

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Previous events"
              onClick={() =>
                setActiveEvent(
                  (activeEvent - 1 + events.length) % events.length
                )
              }
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#303030] transition hover:bg-[#444]">
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next events"
              onClick={() =>
                setActiveEvent((activeEvent + 1) % events.length)
              }
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#303030] transition hover:bg-[#444]">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2">
          {displayedEvents.map((event) => (
            <article
              key={event.title}
              className="overflow-hidden rounded-xl bg-[#303030]">
              <div className="relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-[200px] w-full object-cover sm:h-[180px]"
                />
                <span className="absolute bottom-0 right-5 translate-y-1/2 rounded-full bg-[#80a8a5] px-5 py-3 text-sm font-medium">
                  {event.category}
                </span>
              </div>

              <div className="p-5 sm:p-7">
                <div className="flex flex-wrap gap-x-5 gap-y-3 text-xs text-[#bbb]">
                  <span className="flex items-center gap-2">
                    <CalendarDays size={15} /> 18 Sep 2024
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock3 size={15} /> 6 mins
                  </span>
                  <span className="flex items-center gap-2">
                    <MessageCircle size={15} /> 38 comments
                  </span>
                </div>

                <h3 className="mt-5 min-h-16 text-lg font-semibold leading-8">
                  {event.title}
                </h3>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={event.avatar}
                      alt={event.author}
                    className="h-9 w-9 rounded-full object-cover"
                    />
                    <span className="text-sm font-medium">{event.author}</span>
                  </div>
                  <a
                    href="/blog"
                    className="rounded-xl bg-[#202020] px-5 py-3 text-sm font-semibold transition hover:bg-[#171717]">
                    Keep Reading
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AppPromotion() {
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center px-5 py-12 text-black sm:py-20"
      style={{
        backgroundImage:
          "linear-gradient(110deg,rgba(130,195,133,.94),rgba(112,240,117,.7)),url('/images/audi.png')",
      }}
    >
      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="max-w-xl">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Carento App is Available
          </h2>

          <p className="mt-3 text-sm leading-6 sm:text-base">
            Manage all your car rentals on the go with the Carento app
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="https://play.google.com/store"
              target="_blank"
              rel="noreferrer"
              className="flex w-full min-w-44 items-center gap-3 rounded-lg bg-black px-4 py-3 text-white sm:w-auto"
            >
              <Smartphone size={28} />
              <span>
                <span className="block text-[10px]">GET IT ON</span>
                <strong className="text-lg">Google Play</strong>
              </span>
            </a>

            <a
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noreferrer"
              className="flex w-full min-w-44 items-center gap-3 rounded-lg bg-black px-4 py-3 text-white sm:w-auto"
            >
              <Smartphone size={28} />
              <span>
                <span className="block text-[10px]">Download on the</span>
                <strong className="text-lg">App Store</strong>
              </span>
            </a>
          </div>
        </div>

        <img
          src="/images/app-cars.png"
          alt="Cars available through the Carento app"
          className="relative z-10 mt-10 h-auto w-full object-contain"
        />
      </div>
    </section>
  );
}
// }

// function SubscribeFooter() {
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   function handleSubscribe(
//     event: React.FormEvent<HTMLFormElement>
//   ) {
//     event.preventDefault();

//     setMessage(
//       "Email validated. Connect your newsletter API to complete your subscription."
//     );
//   }

//   return (
//     <footer className="bg-black px-5 py-12 sm:py-16">
//       <div className="mx-auto max-w-5xl">
//         <div className="grid items-center gap-8 md:grid-cols-2">
//           <h2 className="max-w-md text-2xl font-bold leading-9 sm:text-3xl">
//             Subscribe to see secret deals prices drop the moment you sign up!
//           </h2>

//           <form
//             onSubmit={handleSubscribe}
//             className="flex flex-col gap-3 sm:flex-row"
//           >
//             <div className="flex h-14 min-w-0 flex-1 items-center gap-3 rounded-lg border border-[#333] px-4">
//               <Mail size={19} className="shrink-0 text-[#888]" />

//               <input
//                 type="email"
//                 value={email}
//                 onChange={(event) => setEmail(event.target.value)}
//                 placeholder="Enter your email"
//                 aria-label="Email address"
//                 required
//                 className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#777]"
//               />
//             </div>

//             <button
//               type="submit"
//               className="h-14 rounded-xl bg-[#70f075] px-7 font-semibold text-black transition hover:bg-[#5fe765]">
//               Subscribe
//             </button>
//           </form>
//         </div>

//         {message && (
//           <p role="status" className="mt-4 text-sm text-[#70f075]">
//             {message}
//           </p>
//         )}

//         <div className="mt-10 border-t border-[#252525]" />
//       </div>
//     </footer>
//   );
// }

  export function CarentoSections() {
  return (
    <main className="min-h-screen bg-[#171717] font-sans text-white">
      <HowItWorks />
      <LoanCalculator />
      <FeaturedListings />
      <SellYourCar />
      <UpcomingEvents />
      <AppPromotion />
      {/* <SubscribeFooter /> */}
    </main>
  );
}
