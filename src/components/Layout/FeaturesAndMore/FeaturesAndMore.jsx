"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Zap,
  ShieldCheck,
  CreditCard,
  MessageCircle,
  Star,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const FeaturesAndMore = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const whyUsList = [
    {
      icon: <Zap className="w-5 h-5 text-amber-400" />,
      title: "ইনস্ট্যান্ট ডেলিভারি",
      desc: "পেমেন্ট কনফার্মের কয়েক মিনিটে একটিভ।",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-blue-400" />,
      title: "রিপ্লেসমেন্ট গ্যারান্টি",
      desc: "মেয়াদের মধ্যে সমস্যা হলে ফ্রি রিফান্ড।",
    },
    {
      icon: <CreditCard className="w-5 h-5 text-purple-400" />,
      title: "লোকাল পেমেন্ট",
      desc: "বিকাশ, নগদ, রকেট — কার্ড লাগবে না।",
    },
    {
      icon: <MessageCircle className="w-5 h-5 text-emerald-400" />,
      title: "বাংলায় সাপোর্ট",
      desc: "WhatsApp-এ ২৪/৭ আমরা আছি।",
    },
  ];

  const stepsList = [
    {
      step: "১",
      title: "প্রোডাক্ট বাছাই",
      desc: "প্ল্যান সিলেক্ট করে কার্টে দিন।",
    },
    { step: "২", title: "অর্ডার পাঠান", desc: "এক ক্লিকে WhatsApp-এ অর্ডার।" },
    {
      step: "৩",
      title: "পেমেন্ট করুন",
      desc: "বিকাশ/নগদে সেন্ড মানি, TrxID দিন।",
    },
    { step: "৪", title: "একটিভ!", desc: "কয়েক মিনিটেই ব্যবহার শুরু করুন।" },
  ];

  const reviewsList = [
    {
      text: "ChatGPT Plus ১০ মিনিটেই চালু হয়ে গেছে। দাম আর সার্ভিস দুটোই দারুণ।",
      author: "— রাকিব, ঢাকা",
    },
    {
      text: "Canva Pro নিয়ে ডিজাইনের কাজ অনেক সহজ হয়েছে। বিকাশে পেমেন্ট করতে বেশ ভালো লাগলো।",
      author: "— তানিয়া, চট্টগ্রাম",
    },
    {
      text: "একবার সমস্যা হয়েছিল, সঙ্গে সঙ্গে রিফান্ড করে দিয়েছে। বিশ্বাসযোগ্য।",
      author: "— সাকিব, সিলেট",
    },
  ];

  const faqsList = [
    {
      q: "ডেলিভারি কত সময় লাগে?",
      ans: "সাধারণত ৫-৩০ মিনিট। রাতে একটু বেশি লাগতে পারে।",
    },
    {
      q: "অ্যাকাউন্ট কি আমার নিজের ইমেইলে হবে?",
      ans: "প্রতিটি প্রোডাক্টে লেখা আছে — নিজের ইমেইলে, ইনভাইট বা শেয়ার্ড প্রোফাইল।",
    },
    {
      q: "সমস্যা হলে কী হবে?",
      ans: "সাবস্ক্রিপশনের মেয়াদ পর্যন্ত রিপ্লেসমেন্ট বা রিফান্ড সুবিধা পাবেন।",
    },
  ];

  return (
    <div className="bg-background text-foreground space-y-20 py-12">
      <div className="container-width space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            কেন SubscribeBD?
          </h2>
          <p className="text-muted text-sm mt-1">
            আপনার বিশ্বাসই আমাদের সবচেয়ে বড় পুঁজি।
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {whyUsList.map((item, idx) => (
            <div
              key={idx}
              className="bg-surface border border-border p-5 rounded-2xl space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-bold text-base">{item.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="container-width space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            ৪ ধাপে কিনুন
          </h2>
          <p className="text-muted text-sm mt-1">কোনো ঝামেলা নেই।</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stepsList.map((s, idx) => (
            <div
              key={idx}
              className="bg-surface border border-border p-5 rounded-2xl space-y-3"
            >
              <div className="w-8 h-8 rounded-lg bg-[#4f46e5] text-white flex items-center justify-center font-bold text-sm">
                {s.step}
              </div>
              <h3 className="font-bold text-base">{s.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
          <span className="px-5 py-2 rounded-xl bg-pink-600 text-white text-xs font-bold tracking-wide">
            bKash
          </span>
          <span className="px-5 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold tracking-wide">
            Nagad
          </span>
          <span className="px-5 py-2 rounded-xl bg-purple-700 text-white text-xs font-bold tracking-wide">
            Rocket
          </span>
        </div>
      </div>

      <div className="container-width space-y-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            কাস্টমাররা কী বলছেন
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviewsList.map((rev, idx) => (
            <div
              key={idx}
              className="bg-surface border border-border p-6 rounded-2xl space-y-4 flex flex-col justify-between"
            >
              <div className="flex items-center gap-1 text-amber-400">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-foreground leading-relaxed">
                {rev.text}
              </p>
              <p className="text-xs font-semibold text-muted">{rev.author}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="container-width space-y-6 max-w-4xl mx-auto">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            প্রশ্নোত্তর
          </h2>
        </div>

        <div className="space-y-3">
          {faqsList.map((faq, idx) => (
            <div
              key={idx}
              className="bg-surface border border-border rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between p-5 text-left font-semibold text-sm sm:text-base text-foreground"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? (
                  <ChevronUp className="w-4 h-4 text-muted" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-muted" />
                )}
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-5 text-xs sm:text-sm text-muted leading-relaxed border-t border-border pt-3">
                  {faq.ans}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="container-width">
        <div className="w-full bg-[#4f46e5] rounded-3xl p-8 sm:p-12 text-center text-white space-y-4">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            আজই আপনার প্রিমিয়াম শুরু করুন
          </h2>
          <p className="text-xs sm:text-sm text-indigo-100">
            কোড <strong className="underline tracking-wider">SUBBD10</strong>{" "}
            ব্যবহার করে ১০% ছাড় নিন
          </p>
          <div className="pt-2">
            <Link
              href="#products"
              className="inline-block bg-white text-indigo-950 font-bold px-8 py-3.5 rounded-xl text-sm"
            >
              এখনই কিনুন
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesAndMore;
