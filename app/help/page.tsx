'use client'

import Link from "next/link";
import {
  MapPin,
  Clock3,
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  HelpCircle,
  Car,
} from "lucide-react";

const muted =
  "text-[#737373] dark:text-gray-400";
const link =
  "text-[#70f46d] hover:text-[#70f46d] underline underline-offset-4";

const topics = [
  {
    title: "Pick up your vehicle",
    icon: Car,
    blurb: "Collect your car at the agreed location and time.",
    steps: [
      "Choose your pick-up location, date, and time in the search bar, then tap Find a Vehicle.",
      "Confirm your booking and keep your confirmation details handy.",
      "Arrive at the pick-up location with a valid driver's license and a photo ID.",
      "Inspect the vehicle with the agent, sign the agreement, and drive away.",
    ],
  },
  {
    title: "Return your vehicle",
    icon: CheckCircle2,
    blurb: "Bring the car back on time and in good condition.",
    steps: [
      "Return to the drop-off location by your selected return date and time.",
      "Refuel to the same fuel level as at pick-up to avoid refueling charges.",
      "Remove all personal belongings from the car.",
      "Hand the keys to the agent and collect your return receipt.",
    ],
  },
  {
    title: "Drop off instructions",
    icon: MapPin,
    blurb: "Where and how to leave the vehicle.",
    steps: [
      "Use the drop-off address shown in your booking confirmation.",
      "Park in the designated Carento drop-off zone.",
      "For after-hours drop-off, leave the keys in the secure drop box.",
      "You will receive a confirmation email once the car is checked in.",
    ],
  },
  {
    title: "Common questions",
    icon: HelpCircle,
    blurb: "Quick answers about changes, late returns, and drivers.",
    steps: [
      "Can I change my pick-up or return time? Yes — update your booking or contact support before the scheduled time.",
      "What if I return the car late? Late returns may incur an extra-day charge; let us know as soon as possible.",
      "Can someone else pick up the car? Only the registered driver with a valid license can pick up the vehicle.",
    ],
  },
];

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium mb-6"
        >
          <ArrowRight className="-rotate-180 size-5" /> Back to home
        </Link>

        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold">Need help?</h1>
          <p className={muted}>
            Everything you need to know about picking up, returning, and dropping
            off your rental car.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <article
                key={topic.title}
                className="rounded-xl border p-5 sm:p-6 hover:border-[#11ab59]/60 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-[#5edd5b]/10 flex items-center justify-center mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-bold mb-2">{topic.title}</h3>
                <p className={`${muted} text-sm mb-4`}>
                  {topic.blurb}
                </p>
                <ul className="space-y-2 text-sm text-foreground">
                  {topic.steps.map((step, index) => (
                    <li key={index} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <section
          className="mt-12 sm:mt-16 rounded-xl border bg-[#f9f9f9] dark:bg-[#1a1a1a] p-6 sm:p-8"
        >
          <h2 className="text-lg sm:text-xl font-bold mb-4">Still need help?</h2>
          <p className={`${muted} mb-6`}>
            Our support team is ready to help with bookings, changes, and any
            trouble during your trip.
          </p>
          <div className="space-y-3">
            <a
              href="tel:+2348063577401"
              className="flex items-center gap-3 text-sm hover:text-[#11ab59] transition-colors"
            >
              <Phone size={18} />
              <span>+2348063577401</span>
            </a>
            <a
              href="mailto:montfortv22@gmail.com"
              className="flex items-center gap-3 text-sm hover:text-[#11ab59] transition-colors"
            >
              <Mail size={18} />
              <span>montfortv22@gmail.com</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
