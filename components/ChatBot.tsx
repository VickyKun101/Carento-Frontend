"use client";

import { useState } from "react";
import Link from "next/link";
import { IoChatbubbleEllipses, IoClose, IoSend } from "react-icons/io5";
import api from "@/api/api";

const questions = [
  "Hello! I can send your feedback to our team. What is your name?",
  "What email or phone number can we reach you on?",
  "What would you like to tell us?",
];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const step = answers.length;

  const send = async (all: string[]) => {
    setBusy(true);
    setNote("");
    try {
      const [name, contact, message] = all;
      await api.post("feedback", { name, contact, message });
      setSent(true);
    } catch (e: any) {
      setNote(e?.response?.data?.message ?? "Your message was not sent. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = text.trim();
    if (!value || busy) return;
    if (step === 1 && !/^([^\s@]+@[^\s@]+\.[^\s@]+|\+?[\d\s-]{7,20})$/.test(value))
      return setNote("Enter a valid email address or phone number.");
    setNote("");
    setText("");
    const next = [...answers, value];
    setAnswers(next);
    if (next.length === 3) send(next);
  };

  const restart = () => {
    setAnswers([]);
    setSent(false);
    setNote("");
  };

  const bot = "max-w-[85%] rounded-2xl bg-slate-100 dark:bg-slate-800 px-4 py-2";

  return (
    <>
      {open && (
        <div role="dialog" aria-label="Feedback chat"
          className="fixed bottom-44 right-4 z-50 flex h-[60vh] max-h-[500px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border bg-white text-black shadow-2xl dark:bg-slate-900 dark:text-white">
          <div className="flex items-center justify-between bg-green-700 p-4 text-white">
            <div>
              <p className="font-semibold">Carento support</p>
              <Link href="/faq" onClick={() => setOpen(false)} className="text-xs underline">Read the FAQs</Link>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat"><IoClose size={24} /></button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm" aria-live="polite">
            {questions.slice(0, step + 1).map((q, i) => (
              <div key={q} className="space-y-3">
                <p className={bot}>{q}</p>
                {answers[i] && <p className="ml-auto w-fit max-w-[85%] break-words rounded-2xl bg-green-600 px-4 py-2 text-white">{answers[i]}</p>}
              </div>
            ))}
            {busy && <p className={bot}>Sending...</p>}
            {sent && <p className={bot}>Your message has been sent. Thank you, {answers[0]}.</p>}
            {note && <p role="alert" className="text-red-600">{note}</p>}
          </div>

          {sent ? (
            <button type="button" onClick={restart} className="border-t p-4 text-sm font-medium">Send another message</button>
          ) : step === 3 ? (
            <div className="flex gap-4 border-t p-4 text-sm font-medium">
              <button type="button" disabled={busy} onClick={() => send(answers)}>Try again</button>
              <button type="button" disabled={busy} onClick={restart}>Start over</button>
            </div>
          ) : (
            <form onSubmit={submit} className="flex gap-2 border-t p-3">
              <input value={text} onChange={(e) => setText(e.target.value)} maxLength={[100, 150, 2000][step]}
                aria-label={questions[step]} placeholder="Type here..."
                className="min-w-0 flex-1 rounded-xl border bg-transparent px-3 text-base" />
              <button type="submit" aria-label="Send" className="rounded-xl bg-green-600 p-3 text-white"><IoSend /></button>
            </form>
          )}
        </div>
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-label="Open feedback chat" aria-expanded={open}
        className="fixed bottom-28 right-7 z-50 grid size-14 place-content-center rounded-full bg-green-600 text-white shadow-lg active:scale-95">
        <IoChatbubbleEllipses size={28} />
      </button>
    </>
  );
}
