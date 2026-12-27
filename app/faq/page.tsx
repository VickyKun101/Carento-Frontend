import Link from "next/link";

const faqs = [
  ["What is Carento?", "Carento is where you can rent a car by the day or buy one outright."],
  ["How do I create an account?", "Register with your name, email and password, then enter the six-digit code we email you. The code expires after 10 minutes."],
  ["How do I rent a car?", "Choose a car, select Book Now, enter your dates and pickup location, review the total, then confirm and pay."],
  ["How do I buy a car?", "Open a car listed for sale, place your order and pay. Placing the order reserves the car for you."],
  ["How is the rental price calculated?", "The daily rate is multiplied by the number of days, and any security deposit is added. A part day counts as a full day."],
  ["Is online payment live?", "Not yet. Checkout runs in test mode, so no real money is charged."],
  ["What should I bring at pickup?", "Bring a valid driver's licence, a photo ID and your booking reference."],
  ["How do I contact support?", "Use the chat button on this page or call +2348063577401."],
];

export const metadata = { title: "FAQs | Carento" };

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-center text-3xl sm:text-4xl font-bold">Frequently asked questions</h1>
      <p className="mt-3 text-center opacity-70">
        Can&apos;t find your answer? Send us a message with the chat button.
      </p>
      <div className="mt-8 divide-y rounded-2xl border px-5">
        {faqs.map(([question, answer], i) => (
          <details key={question} name="faq" open={i === 0} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
              {question}
              <span aria-hidden className="text-xl text-green-600 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-6 opacity-75">{answer}</p>
          </details>
        ))}
      </div>
      <p className="mt-6 text-center">
        <Link href="/help" className="underline underline-offset-4">Pickup and return instructions</Link>
      </p>
    </div>
  );
}
