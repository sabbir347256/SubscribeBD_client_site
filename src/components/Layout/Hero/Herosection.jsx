import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, Star } from "lucide-react";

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
    <div className="relative overflow-hidden  transition-colors duration-200 pt-8 pb-16">
      <div className="container-width">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12  min-h-[550px]">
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

          <div className="col-span-full mt-8 flex w-full items-center justify-center overflow-visible lg:col-span-5 lg:mt-0">
            <div className="hero-orbit-viewport relative flex h-[360px] w-full max-w-[460px] items-center justify-center sm:h-[420px] lg:h-[460px]">
              <div className="hero-orbit relative h-[460px] w-[460px] shrink-0">
                <div className="absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-emerald-500/20" />
                <div className="absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-500/15" />
                <div className="absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-500/10" />
                <div className="absolute left-1/2 top-1/2 h-[390px] w-px -translate-x-1/2 -translate-y-1/2 bg-emerald-500/15" />
                <div className="absolute left-1/2 top-1/2 h-px w-[390px] -translate-x-1/2 -translate-y-1/2 bg-emerald-500/15" />

                <div className="hero-orbit-track absolute inset-0">
                  {[
                    {
                      name: "ChatGPT Plus",
                      sub: "AI Assistant",
                      logo: "C",
                      color: "bg-emerald-600",
                    },
                    {
                      name: "Canva Pro",
                      sub: "Design Tool",
                      logo: "Ca",
                      color: "bg-purple-600",
                    },
                    {
                      name: "Netflix",
                      sub: "Entertainment",
                      logo: "N",
                      color: "bg-red-600",
                    },
                    {
                      name: "Gemini Advanced",
                      sub: "AI Assistant",
                      logo: "G",
                      color: "bg-blue-600",
                    },
                    {
                      name: "Spotify",
                      sub: "Music Streaming",
                      logo: "S",
                      color: "bg-green-600",
                    },
                    {
                      name: "YouTube Premium",
                      sub: "Video Streaming",
                      logo: "Y",
                      color: "bg-red-500",
                    },
                    {
                      name: "Adobe CC",
                      sub: "Creative Suite",
                      logo: "A",
                      color: "bg-rose-600",
                    },
                    {
                      name: "NordVPN",
                      sub: "Online Security",
                      logo: "N",
                      color: "bg-sky-600",
                    },
                  ].map((item, index) => (
                    <div
                      key={item.name}
                      className="hero-orbit-item absolute"
                      style={{ "--angle": `${index * 45}deg` }}
                    >
                      <div className="hero-orbit-card flex w-[124px] items-center gap-2.5 rounded-xl border border-border bg-surface p-3 shadow-card">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.color} text-sm font-bold text-white`}
                        >
                          {item.logo}
                        </div>
                        <div className="min-w-0">
                          <h4 className="truncate text-xs font-bold text-foreground">
                            {item.name}
                          </h4>
                          <p className="mt-0.5 truncate text-[10px] text-muted">
                            {item.sub}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="absolute left-1/2 top-1/2 z-10 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-emerald-500/50 bg-surface text-center shadow-[0_0_45px_rgba(16,185,129,0.15)]">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-extrabold tracking-wide text-foreground">
                    SUBSCRIBE BD
                  </h3>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-widest text-emerald-500">
                    Premium Hub
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span className="text-[9px] font-semibold text-emerald-500">
                      All Services Active
                    </span>
                  </div>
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
    </div>
  );
};

export default Herosection;
