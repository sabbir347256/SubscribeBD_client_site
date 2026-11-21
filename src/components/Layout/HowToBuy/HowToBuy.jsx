import Link from "next/link";
import {
  ShoppingBag,
  CreditCard,
  PackageCheck,
  BadgeCheck,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ShoppingBag,
    title: "প্রোডাক্ট নির্বাচন করুন",
    description:
      "আমাদের শপ থেকে আপনার পছন্দের ChatGPT, Gemini, Canva, Netflix অথবা অন্য যেকোনো ডিজিটাল প্রোডাক্ট বেছে নিন।",
  },
  {
    number: "02",
    icon: CreditCard,
    title: "অর্ডার ও পেমেন্ট করুন",
    description:
      "আপনার প্রয়োজনীয় প্যাকেজ নির্বাচন করে অর্ডার সম্পন্ন করুন এবং বিকাশ অথবা নগদের মাধ্যমে পেমেন্ট করুন।",
  },
  {
    number: "03",
    icon: PackageCheck,
    title: "প্রোডাক্ট গ্রহণ করুন",
    description:
      "পেমেন্ট ও অর্ডার যাচাইয়ের পর আপনার নির্বাচিত ডিজিটাল প্রোডাক্টের অ্যাক্সেস বা ডেলিভারি পেয়ে যাবেন।",
  },
];

export default function HowToBuy() {
  return (
    <section>
      <div className="container-width">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-primary shadow-sm">
            <ShoppingBag size={15} />
            Simple Shopping Process
          </span>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            মাত্র ৩ ধাপে <span className="text-[#5541f5]">কিনে ফেলুন</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
            প্রিমিয়াম ডিজিটাল প্রোডাক্ট কেনা এখন আগের চেয়ে অনেক সহজ। কয়েকটি সহজ
            ধাপ অনুসরণ করলেই পেয়ে যাবেন আপনার পছন্দের সার্ভিস।
          </p>
        </div>

        <div className="relative grid gap-8 md:grid-cols-3 md:gap-6">
          <div className="absolute left-[20%] right-[20%] top-12 hidden border-t-2 border-dashed border-violet-200 dark:border-violet-500/30 md:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative text-center">
                <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[28px] border border-border bg-surface shadow-[0_10px_35px_rgba(85,65,245,0.07)] transition-colors duration-300">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#5541f5] text-white shadow-lg shadow-violet-500/20">
                    <Icon size={26} strokeWidth={1.8} />
                  </div>

                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-4 border-background bg-slate-900 text-xs font-bold text-white dark:bg-violet-600">
                    {index + 1}
                  </span>
                </div>

                <div className="mx-auto max-w-sm rounded-2xl border border-border bg-surface px-6 py-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl dark:hover:border-violet-500/40">
                  <span className="text-xs font-extrabold tracking-[0.2em] text-primary">
                    STEP {step.number}
                  </span>

                  <h3 className="mt-3 text-xl font-bold text-foreground">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-border bg-surface p-6 transition-colors duration-300 sm:flex sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-[#5541f5] dark:bg-violet-500/10 dark:text-violet-400">
              <BadgeCheck size={24} />
            </div>

            <div>
              <h3 className="font-bold text-foreground">
                কেনাকাটা নিয়ে কোনো প্রশ্ন আছে?
              </h3>
              <p className="mt-1 text-sm leading-6 text-muted">
                আমাদের টিম আপনাকে সাহায্য করতে প্রস্তুত।
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#5541f5] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4430df] hover:shadow-lg hover:shadow-violet-500/20 sm:mt-0"
          >
            <MessageCircle size={17} />
            যোগাযোগ করুন
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
