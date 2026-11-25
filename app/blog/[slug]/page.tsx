/** @jsxRuntime classic */
"use client";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elementName: string]: any;
    }
  }
}

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

const articles: Record<string, { category: string; title: string; intro: string; sections: { heading: string; body: string }[] }> = {
  "choosing-the-right-rental-car": {
    category: "Car rental",
    title: "How to choose the right rental car for your journey",
    intro: "The right rental vehicle should fit the journey, the passengers and the practical details of your trip—not just the first car that catches your eye.",
    sections: [
      { heading: "Start with your journey", body: "Consider how far you will travel, the roads you expect to use and how much luggage you need to carry. A compact car can suit city trips, while a larger vehicle may be more comfortable for a family journey." },
      { heading: "Check the rental terms", body: "Before booking, review the daily rate, security deposit, minimum rental period, mileage policy and what is included. Confirm the pickup and return times and locations." },
      { heading: "Inspect the vehicle at pickup", body: "Walk around the vehicle, note any existing marks and confirm the fuel level and mileage. Make sure any agreed condition notes are recorded before you leave." },
    ],
  },
  "before-buying-a-used-car": {
    category: "Buying advice",
    title: "What to check before buying a pre-owned vehicle",
    intro: "A careful review helps you understand a vehicle's condition and make a more informed purchase decision.",
    sections: [
      { heading: "Review its history and documents", body: "Ask for available service records and verify that the vehicle identification and ownership documents are consistent. Resolve questions about outstanding obligations before proceeding." },
      { heading: "Inspect condition and maintenance", body: "Check the bodywork, tyres, lights, interior and visible engine components. A qualified independent mechanic can assess mechanical condition more thoroughly." },
      { heading: "Arrange a proper test drive", body: "Pay attention to braking, steering, transmission behaviour and unusual sounds. Do not rely on photographs or a short description as a substitute for inspection." },
    ],
  },
  "rental-pickup-checklist": {
    category: "Travel tips",
    title: "Your vehicle rental pickup checklist",
    intro: "A few checks before driving away can make the rental experience clearer and help avoid misunderstandings later.",
    sections: [
      { heading: "Confirm your booking", body: "Check the vehicle, rental dates, pickup location, return location and the total amount due against your booking confirmation." },
      { heading: "Record the vehicle condition", body: "Inspect the exterior and interior, note existing damage and take dated photographs where appropriate. Confirm the mileage and fuel level." },
      { heading: "Understand the return process", body: "Ask where and when to return the vehicle, how extensions are handled and whom to contact if your plans change." },
    ],
  },
};

export default function BlogArticlePage() {
  const params = useParams<{ slug: string }>();
  const article = articles[params.slug];

  if (!article) {
    return <main className="min-h-[60vh] bg-slate-50 px-4 py-20 text-center dark:bg-slate-950"><h1 className="text-2xl font-bold text-slate-900 dark:text-white">Article not found</h1><Link href="/blog" className="mt-5 inline-block text-green-700">Back to journal</Link></main>;
  }

  return (
    <main className="min-h-screen bg-slate-50 py-12 dark:bg-slate-950">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link href="/blog" className="text-sm font-semibold text-green-700 hover:underline dark:text-green-400">← Back to journal</Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-widest text-green-700 dark:text-green-400">{article.category}</p>
        <h1 className="mt-3 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl dark:text-white">{article.title}</h1>
        <p className="mt-5 text-lg leading-8 text-slate-500 dark:text-slate-300">{article.intro}</p>
        <div className="mt-8 h-52 rounded-2xl bg-gradient-to-br from-slate-800 via-slate-700 to-green-900 sm:h-64" />
        <div className="mt-9 space-y-8">
          {article.sections.map((section) => <section key={section.heading}><h2 className="text-xl font-bold text-slate-900 dark:text-white">{section.heading}</h2><p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{section.body}</p></section>)}
        </div>
        <div className="mt-10 rounded-2xl bg-green-50 p-6 dark:bg-green-950/30"><h2 className="font-bold text-slate-900 dark:text-white">Ready for your next journey?</h2><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Explore the vehicles currently listed on Carento.</p><Link href="/vehicles" className="mt-4 inline-flex rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700">Browse vehicles</Link></div>
      </article>
    </main>
  );
}
