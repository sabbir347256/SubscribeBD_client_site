'use client';

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  MessageCircle,
  Headset,
  CircleHelp,
  ArrowRight,
} from "lucide-react";

const faqs = [
  {
    question: "SubscribeBD থেকে কী কী প্রোডাক্ট কিনতে পারব?",
    answer:
      "SubscribeBD থেকে ChatGPT, Gemini, Canva, Netflix, Spotify, YouTube Premium, Microsoft 365, NordVPN, Prime Video, Adobe Creative Cloud সহ বিভিন্ন জনপ্রিয় ডিজিটাল প্রোডাক্ট কিনতে পারবেন।",
  },
  {
    question: "কীভাবে পেমেন্ট করতে পারব?",
    answer:
      "আপনি বিকাশ এবং নগদের মতো জনপ্রিয় লোকাল পেমেন্ট মাধ্যম ব্যবহার করে সহজেই আপনার অর্ডারের পেমেন্ট করতে পারবেন। কোনো আন্তর্জাতিক ডলার কার্ডের প্রয়োজন নেই।",
  },
  {
    question: "অর্ডার করার কতক্ষণ পর প্রোডাক্ট পাব?",
    answer:
      "সাধারণত অর্ডার ও পেমেন্ট কনফার্ম হওয়ার পর প্রায় ৫ মিনিটের মধ্যে ডেলিভারি সম্পন্ন হয়। তবে কিছু প্রোডাক্টের ক্ষেত্রে অতিরিক্ত সময় প্রয়োজন হতে পারে।",
  },
  {
    question: "প্রোডাক্টে সমস্যা হলে কী করব?",
    answer:
      "প্রোডাক্ট ব্যবহারের সময় কোনো সমস্যা হলে আমাদের কাস্টমার সাপোর্টের সঙ্গে যোগাযোগ করুন। প্রযোজ্য ক্ষেত্রে রিপ্লেসমেন্ট গ্যারান্টি অনুযায়ী সমাধান দেওয়া হবে।",
  },
  {
    question: "কেনার পর কি কাস্টমার সাপোর্ট পাব?",
    answer:
      "অবশ্যই। প্রোডাক্ট কেনা, অ্যাক্সেস এবং ব্যবহার সংক্রান্ত যেকোনো সমস্যায় আমাদের সাপোর্ট টিমের সাহায্য নিতে পারবেন।",
  },
  {
    question: "SubscribeBD কি নিরাপদ?",
    answer:
      "আমরা নিরাপদ অর্ডার প্রসেস, নির্ভরযোগ্য পেমেন্ট এবং কাস্টমার সাপোর্টের মাধ্যমে একটি সহজ ও বিশ্বস্ত কেনাকাটার অভিজ্ঞতা দেওয়ার চেষ্টা করি।",
  },
];

export default function FAQ() {
  const [activeFaq, setActiveFaq] = useState(0);

  return (
    <section>
      <div className="grid container-width gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary shadow-sm">
            <CircleHelp size={15} />
            Frequently Asked Questions
          </span>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            আপনার মনে থাকা
            <span className="block text-[#5541f5]">সব প্রশ্নের উত্তর</span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:text-base">
            আমাদের সার্ভিস, পেমেন্ট, ডেলিভারি কিংবা প্রোডাক্ট নিয়ে সাধারণত যেসব
            প্রশ্ন থাকে, সেগুলোর উত্তর এখানে পেয়ে যাবেন।
          </p>

          <div className="mt-9 rounded-2xl border border-border bg-surface p-6 transition-colors duration-300">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-[#5541f5] dark:bg-violet-500/10 dark:text-violet-400">
                <Headset size={22} />
              </div>

              <div>
                <h3 className="font-bold text-foreground">
                  আরও সাহায্য প্রয়োজন?
                </h3>
                <p className="mt-1 text-xs text-muted">
                  আমাদের সাপোর্ট টিমের সঙ্গে কথা বলুন।
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#5541f5] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#4430df] hover:shadow-lg hover:shadow-violet-500/20"
            >
              <MessageCircle size={17} />
              সাপোর্টে যোগাযোগ করুন
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-violet-200 bg-surface shadow-[0_8px_30px_rgba(85,65,245,0.07)] dark:border-violet-500/30 dark:shadow-[0_8px_30px_rgba(85,65,245,0.12)]"
                    : "border-border bg-surface hover:border-violet-200 dark:hover:border-violet-500/30"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-colors duration-300 ${
                        isOpen
                          ? "bg-[#5541f5] text-white"
                          : "bg-violet-50 text-violet-600 dark:bg-violet-500/10 dark:text-violet-400"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`text-sm font-bold leading-6 transition-colors duration-300 sm:text-base ${
                        isOpen ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-primary" : "text-muted"
                    }`}
                  />
                </button>

                <div
                  id={`faq-answer-${index}`}
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-border px-5 pb-6 pt-4 pl-[4.5rem] text-sm leading-7 text-muted sm:px-7 sm:pl-[5.75rem]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
