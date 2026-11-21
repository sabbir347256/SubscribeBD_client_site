"use client";

import Link from "next/link";
import {
  Wallet,
  Zap,
  ShieldCheck,
  RefreshCcw,
  Headset,
  CreditCard,
  Sparkles,
  ArrowRight,
  Star,
} from "lucide-react";

const benefits = [
  {
    icon: Wallet,
    title: "লোকাল পেমেন্ট সুবিধা",
    description:
      "কোনো ডলার কার্ডের ঝামেলা ছাড়াই বিকাশ ও নগদের মাধ্যমে সহজেই পেমেন্ট করতে পারবেন।",
    color:
      "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400",
  },
  {
    icon: Zap,
    title: "দ্রুত ডেলিভারি",
    description:
      "অর্ডার কনফার্ম হওয়ার পর সাধারণত মাত্র ৫ মিনিটের মধ্যেই আপনার ডিজিটাল প্রোডাক্ট ডেলিভারি দেওয়া হয়।",
    color:
      "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
  },
  {
    icon: ShieldCheck,
    title: "নিরাপদ ও বিশ্বস্ত সার্ভিস",
    description:
      "আপনার অর্ডার এবং পেমেন্টের প্রতিটি ধাপে আমরা সর্বোচ্চ গুরুত্ব দিই নিরাপত্তাকে।",
    color:
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  },
  {
    icon: RefreshCcw,
    title: "রিপ্লেসমেন্ট গ্যারান্টি",
    description:
      "প্রযোজ্য ক্ষেত্রে সার্ভিসে সমস্যা হলে আমাদের রিপ্লেসমেন্ট গ্যারান্টি অনুযায়ী সাপোর্ট পাবেন।",
    color: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
  },
  {
    icon: Headset,
    title: "কাস্টমার সাপোর্ট",
    description:
      "কেনাকাটা থেকে শুরু করে ব্যবহার পর্যন্ত যেকোনো প্রয়োজনে আমাদের সাপোর্ট টিম পাশে থাকবে।",
    color: "bg-pink-50 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400",
  },
  {
    icon: CreditCard,
    title: "সাশ্রয়ী মূল্য",
    description:
      "জনপ্রিয় প্রিমিয়াম ডিজিটাল সার্ভিসগুলো পান বাংলাদেশের ব্যবহারকারীদের উপযোগী মূল্যে।",
    color:
      "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
  },
];

export default function WhyUs() {
  return (
    <section className="px-5 transition-colors duration-300 sm:px-8">
      <div className="container-width">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary shadow-sm">
            <Sparkles size={15} />
            Why SubscribeBD
          </span>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            কেন <span className="text-[#5541f5]">SubscribeBD</span> বেছে নেবেন?
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
            প্রিমিয়াম ডিজিটাল সার্ভিস কেনাকাটা হোক আরও সহজ, দ্রুত এবং
            নির্ভরযোগ্য। আপনার প্রয়োজনীয় সবকিছু এক জায়গায়।
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-[0_15px_45px_rgba(85,65,245,0.09)] dark:hover:border-violet-500/40 dark:hover:shadow-[0_15px_45px_rgba(85,65,245,0.13)]"
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${item.color} transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon size={25} strokeWidth={1.9} />
                </div>

                <h3 className="mb-3 text-lg font-bold text-foreground">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-muted">
                  {item.description}
                </p>

                <div className="mt-6 h-1 w-10 rounded-full bg-violet-100 transition-all duration-300 group-hover:w-16 group-hover:bg-[#5541f5] dark:bg-violet-500/20 dark:group-hover:bg-violet-400" />
              </div>
            );
          })}
        </div>

        <div className="relative mt-14 overflow-hidden rounded-3xl bg-[#5541f5] px-7 py-10 text-white shadow-[0_15px_50px_rgba(85,65,245,0.15)] sm:px-12 lg:flex lg:items-center lg:justify-between lg:py-12">
          <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-4 -top-12 h-52 w-52 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

          <div className="relative z-10 max-w-xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
              <Star size={13} fill="currentColor" />
              Premium Digital Experience
            </div>

            <h3 className="text-2xl font-extrabold leading-snug text-white sm:text-3xl">
              আপনার প্রিয় প্রিমিয়াম সার্ভিস এখন হাতের নাগালে!
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/75">
              আর দেরি কেন? আপনার পছন্দের ডিজিটাল প্রোডাক্টটি আজই কিনে ফেলুন।
            </p>
          </div>

          <Link
            href="/products"
            className="relative z-10 mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-[#5541f5] transition-all duration-300 hover:-translate-y-1 hover:bg-violet-50 hover:shadow-lg dark:bg-[#100d27] dark:text-white dark:hover:bg-[#1c1740] lg:mt-0"
          >
            প্রোডাক্ট দেখুন
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
