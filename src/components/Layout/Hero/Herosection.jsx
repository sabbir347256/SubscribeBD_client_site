import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";

const Herosection = () => {
  const brandList = [
    "Gemini",
    "Canva",
    "Netflix",
    "Spotify",
    "YouTube",
    "Microsoft 365",
    "NordVPN",
    "ChatGPT",
    "Prime Video",
    "Adobe CC",
  ];

  return (
    <section className="relative overflow-hidden bg-background text-foreground transition-colors duration-200 pt-8 pb-16">
      <div className="container-width">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[550px]">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs sm:text-sm font-medium text-foreground">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>এখন ডেলিভারি চলছে • গড়ে ৫ মিনিট</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.2]">
              প্রিমিয়াম অ্যাপ,{" "}
              <span className="text-[#3b82f6] dark:text-[#60a5fa]">
                বাংলাদেশি টাকায়
              </span>{" "}
              — সহজে, নিরাপদে
            </h1>

            <p className="text-base sm:text-lg text-muted max-w-xl font-normal leading-relaxed">
              ChatGPT, Gemini, Canva, Netflix, VPN — ডলার কার্ড ছাড়াই
              বিকাশ/নগদে কিনুন। সব সাবস্ক্রিপশনে রিপ্লেসমেন্ট গ্যারান্টি।
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#products"
                className="flex items-center gap-2 bg-[#4f46e5] hover:bg-[#4338ca] text-white font-semibold px-7 py-3.5 rounded-xl transition-colors"
              >
                <span>প্রোডাক্ট দেখুন</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#how-to-buy"
                className="flex items-center gap-2 bg-surface hover:bg-border text-foreground font-semibold px-7 py-3.5 rounded-xl border border-border transition-colors"
              >
                কীভাবে কিনবেন
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border mt-8 max-w-lg">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                  ৫,০০০+
                </h3>
                <p className="text-xs sm:text-sm text-muted mt-0.5">
                  সন্তুষ্ট কাস্টমার
                </p>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center gap-1">
                  <span>৪.৯</span>
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                </h3>
                <p className="text-xs sm:text-sm text-muted mt-0.5">
                  গড় রেটিং
                </p>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                  ২৪/৭
                </h3>
                <p className="text-xs sm:text-sm text-muted mt-0.5">সাপোর্ট</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative hidden lg:block h-[420px]">
            <div className="absolute top-4 right-10 bg-surface border border-border p-4 rounded-2xl shadow-card w-64 animate-[float_5s_ease-in-out_infinite]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white font-bold text-lg">
                  C
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    ChatGPT Plus
                  </h4>
                  <p className="text-xs text-muted">৳৯,৪৫০ / মাস</p>
                </div>
              </div>
            </div>

            <div className="absolute top-36 right-48 bg-surface border border-border p-4 rounded-2xl shadow-card w-64 animate-[float_6s_ease-in-out_infinite_1s]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white font-bold text-sm">
                  Ca
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    Canva Pro
                  </h4>
                  <p className="text-xs text-muted">৳৯২০ / মাস</p>
                </div>
              </div>
            </div>

            <div className="absolute top-48 right-0 bg-surface border border-border p-4 rounded-2xl shadow-card w-64 animate-[float_5.5s_ease-in-out_infinite_0.5s]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white font-bold text-sm">
                  N
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    Netflix Premium
                  </h4>
                  <p className="text-xs text-muted">৳৩৫০ / মাস</p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-2 right-24 bg-surface border border-border p-4 rounded-2xl shadow-card w-64 animate-[float_7s_ease-in-out_infinite_1.5s]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  G
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    Gemini Advanced
                  </h4>
                  <p className="text-xs flex items-center gap-1 text-emerald-500 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> একটিভ হয়েছে
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full overflow-hidden border-t border-b border-border mt-16 py-5 bg-surface">
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
          {brandList.concat(brandList, brandList).map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 text-muted hover:text-foreground font-semibold text-lg tracking-wide transition-colors px-4"
            >
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Herosection;
