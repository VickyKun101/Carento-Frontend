"use client";

import Link from "next/link";
import { FaArrowRight } from "react-icons/fa6";

const posts = [
  {
    slug: "choosing-the-right-rental-car",
    category: "Car rental",
    title: "How to choose the right rental car for your journey",
    excerpt: "A practical checklist for matching vehicle size, comfort, running costs and trip requirements before you book.",
    date: "Carento Guide",
    read: "5 min read",
  },
  {
    slug: "before-buying-a-used-car",
    category: "Buying advice",
    title: "What to check before buying a pre-owned vehicle",
    excerpt: "Understand the essentials: service history, vehicle condition, documentation and a proper inspection.",
    date: "Carento Guide",
    read: "6 min read",
  },
  {
    slug: "rental-pickup-checklist",
    category: "Travel tips",
    title: "Your vehicle rental pickup checklist",
    excerpt: "The important details to confirm at pickup so your rental starts smoothly and expectations are clear.",
    date: "Carento Guide",
    read: "4 min read",
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-700 dark:text-green-400">Carento journal</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 dark:text-white">Insights for every journey</h1>
          <p className="mt-4 text-base leading-7 text-slate-500 dark:text-slate-400">Helpful guidance on renting, buying and looking after your vehicle. New articles can later be managed through a content administration system.</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <article key={post.slug} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
              <div className="flex h-36 items-end rounded-xl bg-gradient-to-br from-slate-800 via-slate-700 to-green-900 p-5">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{post.category}</span>
              </div>
              <p className="mt-5 text-xs font-medium text-slate-400">{post.date} · {post.read}</p>
              <h2 className="mt-2 text-xl font-bold leading-snug text-slate-900 dark:text-white">{post.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-6 text-slate-500 dark:text-slate-400">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800 dark:text-green-400">Read article <FaArrowRight size={12}/></Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
