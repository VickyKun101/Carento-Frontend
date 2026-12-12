"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CiMail, CiLock } from "react-icons/ci";
import { FaArrowRightLong } from "react-icons/fa6";
import { toast } from "react-toastify";
import { ResendRegistrationCode, VerifyRegistration } from "@/api/authService";

export default function VerifyEmailPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    const pendingEmail = sessionStorage.getItem("carentoPendingEmail") ?? "";
    setEmail(pendingEmail);
    if (!pendingEmail) router.replace("/auth/register");
  }, [router]);

  // useEffect(() => {
  //   if (seconds <= 0) return;
  //   const timer = window.setTimeout(() => setSeconds((value) => value - 1), 1000);
  //   return () => window.clearTimeout(timer);
  // }, [seconds]);

  useEffect(() => {
  const fromUrl = new URLSearchParams(window.location.search).get("email");
  const pendingEmail = fromUrl || sessionStorage.getItem("carentoPendingEmail") || "";
  setEmail(pendingEmail);
  if (!pendingEmail) router.replace("/auth/register");
}, [router]);

  const verify = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(code)) return toast.error("Enter the six-digit code from your email");
    setLoading(true);
    try {
      const result = await VerifyRegistration({ email, code });
      if (!result.status) return toast.error(result.message);
      sessionStorage.removeItem("carentoPendingEmail");
      toast.success(result.message);
      router.replace("/auth");
    } catch (error: any) {
      toast.error(error?.response?.data?.message ?? "Verification failed. Please try again.");
    } finally { setLoading(false); }
  };

  const resend = async () => {
    setResending(true);
    try {
      const result = await ResendRegistrationCode(email);
      if (!result.status) return toast.error(result.message);
      setSeconds(60); setCode(""); toast.success(result.message);
    } catch (error: any) { toast.error(error?.response?.data?.message ?? "Could not resend the code"); }
    finally { setResending(false); }
  };

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-green-600 flex items-center justify-center shadow-lg shadow-green-600/20"><CiMail className="text-white text-3xl" /></div>
          <h1 className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">Verify your email</h1>
          <p className="mt-2 text-sm text-slate-500">We sent a six-digit verification code to</p>
          <p className="mt-1 font-semibold text-slate-800 break-all">{email || "your email address"}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/50 p-6 sm:p-8">
          <form onSubmit={verify} className="space-y-5">
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-slate-700 mb-2">Verification code</label>
              <div className="relative"><CiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-2xl pointer-events-none" /><input id="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} placeholder="000000" required className="w-full h-14 rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-center text-xl tracking-[0.6em] font-bold text-slate-900 outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10" /></div>
              <p className="mt-2 text-xs text-slate-500">The code expires 10 minutes after it was sent.</p>
            </div>
            <button type="submit" disabled={loading || code.length !== 6 || !email} className="w-full h-12 rounded-xl bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2">{loading ? "Verifying..." : <>Verify and create account <FaArrowRightLong size={14} /></>}</button>
          </form>
          <div className="mt-6 text-center text-sm text-slate-500">Didn't receive the code? {seconds > 0 ? <span>Resend in {seconds}s</span> : <button type="button" onClick={resend} disabled={resending} className="font-semibold text-green-600 hover:text-green-700 disabled:opacity-50">{resending ? "Sending..." : "Resend code"}</button>}</div>
          <p className="mt-5 text-center text-sm"><Link href="/auth/register" className="font-medium text-slate-500 hover:text-green-600">Back to registration</Link></p>
        </div>
      </div>
    </main>
  );
}
