"use client";

import React, { useState } from "react";
import { Search, Check, ShoppingCart, Sparkles } from "lucide-react";

const HomeProduct = () => {
  const [activeTab, setActiveTab] = useState("সব");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDurations, setSelectedDurations] = useState({});

  const categories = ["সব", "AI", "ডিজাইন", "এন্টারটেইনমেন্ট", "VPN", "অফিস"];

  const products = [
    {
      id: 1,
      title: "ChatGPT Plus",
      category: "AI",
      badge: "সেরা ডিল",
      description: "আপনার নিজের ইমেইলে",
      logo: "C",
      logoBg: "bg-emerald-500",
      features: ["GPT-5 অ্যাক্সেস", "ইমেজ ও ফাইল আপলোড"],
      plans: [
        {
          duration: "১ মাস",
          price: "৳১৪৫০",
          oldPrice: "৳১৮০০",
          discount: "১৯% ছাড়",
        },
        {
          duration: "৩ মাস",
          price: "৳৪২০০",
          oldPrice: "৳৫,৪০০",
          discount: "২২% ছাড়",
        },
      ],
    },
    {
      id: 2,
      title: "Gemini Advanced",
      category: "AI",
      description: "আপনার নিজের ইমেইলে",
      logo: "G",
      logoBg: "bg-blue-600",
      features: ["২ TB স্টোরেজ", "Google অ্যাপে AI"],
      plans: [
        {
          duration: "১ মাস",
          price: "৳১১০০",
          oldPrice: "৳১৫০০",
          discount: "২৭% ছাড়",
        },
        {
          duration: "১২ মাস",
          price: "৳৯৯০০",
          oldPrice: "৳১৪,০০০",
          discount: "২৯% ছাড়",
        },
      ],
    },
    {
      id: 3,
      title: "Canva Pro",
      category: "ডিজাইন",
      badge: "জনপ্রিয়",
      description: "টিম ইনভাইট",
      logo: "Ca",
      logoBg: "bg-purple-600",
      features: ["Magic Studio টুলস", "ব্র্যান্ড কিট"],
      plans: [
        {
          duration: "১ মাস",
          price: "৳১২০",
          oldPrice: "৳২৫০",
          discount: "৫২% ছাড়",
        },
        {
          duration: "১২ মাস",
          price: "৳৯৯০",
          oldPrice: "৳২,২০০",
          discount: "৫৫% ছাড়",
        },
      ],
    },
    {
      id: 4,
      title: "Netflix Premium",
      category: "এন্টারটেইনমেন্ট",
      description: "শেয়ার্ড প্রোফাইল",
      logo: "N",
      logoBg: "bg-red-600",
      features: ["4K আল্ট্রা HD", "পিন-প্রোটেক্টेड প্রোফাইল"],
      plans: [
        {
          duration: "১ মাস",
          price: "৳৩৫০",
          oldPrice: "৳৬০০",
          discount: "৪২% ছাড়",
        },
        {
          duration: "৩ মাস",
          price: "৳৯৯০",
          oldPrice: "৳১,৮০০",
          discount: "৪৫% ছাড়",
        },
      ],
    },
    {
      id: 5,
      title: "Spotify Premium",
      category: "এন্টারটেইনমেন্ট",
      description: "আপনার অ্যাকাউন্টে",
      logo: "S",
      logoBg: "bg-emerald-600",
      features: ["অ্যাড-ফ্রি", "অফলাইন ডাউনলোড"],
      plans: [
        {
          duration: "১ মাস",
          price: "৳২২০",
          oldPrice: "৳৪০০",
          discount: "৪৫% ছাড়",
        },
        {
          duration: "৬ মাস",
          price: "৳১,১০০",
          oldPrice: "৳২,৪০০",
          discount: "৫৪% ছাড়",
        },
      ],
    },
    {
      id: 6,
      title: "VPN প্রিমিয়াম",
      category: "VPN",
      description: "৫ ডিভাইস",
      logo: "V",
      logoBg: "bg-blue-500",
      features: ["হাই-স্পিড সার্ভার", "নো-লগ পলিসি"],
      plans: [
        {
          duration: "১ মাস",
          price: "৳১৮০",
          oldPrice: "৳৩৫০",
          discount: "৪৯% ছাড়",
        },
        {
          duration: "১২ মাস",
          price: "৳১,৫০০",
          oldPrice: "৳৩,৫০০",
          discount: "৫৭% ছাড়",
        },
      ],
    },
    {
      id: 7,
      title: "YouTube Premium",
      category: "এন্টারটেইনমেন্ট",
      description: "ফ্যামিলি ইনভাইট",
      logo: "Y",
      logoBg: "bg-red-500",
      features: ["অ্যাড-ফ্রি ভিডিও", "ব্যাকগ্রাউন্ড প্লে"],
      plans: [
        {
          duration: "১ মাস",
          price: "৳১৬০",
          oldPrice: "৳৩০০",
          discount: "৪৭% ছাড়",
        },
        {
          duration: "১২ মাস",
          price: "৳১,৪০০",
          oldPrice: "৳৩,০০০",
          discount: "৫৩% ছাড়",
        },
      ],
    },
    {
      id: 8,
      title: "Microsoft 365",
      category: "অফিস",
      badge: "সেরا ভ্যালু",
      description: "১ বছরের লাইসেন্স",
      logo: "M",
      logoBg: "bg-orange-600",
      features: ["Word, Excel, PowerPoint", "৬ TB OneDrive"],
      plans: [
        {
          duration: "১২ মাস",
          price: "৳১৫০০",
          oldPrice: "৳৬০০০",
          discount: "৭৫% ছাড়",
        },
      ],
    },
  ];

  const handlePlanSelect = (productId, planIndex) => {
    setSelectedDurations((prev) => ({
      ...prev,
      [productId]: planIndex,
    }));
  };

  const filteredProducts = products.filter((item) => {
    const matchesTab = activeTab === "সব" || item.category === activeTab;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <section className="bg-background text-foreground transition-colors duration-200 py-12">
      <div className="container-width space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-surface border border-border text-xs font-semibold text-primary">
              <Sparkles className="w-3.5 h-3.5" />
              <span>জনপ্রিয় কালেকশন</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              জনপ্রিয়{" "}
              <span className="text-[#3b82f6] dark:text-[#60a5fa]">
                সাবস্ক্রিপশন
              </span>
            </h2>
            <p className="text-muted text-sm sm:text-base">
              প্ল্যান বেছে নিন, কার্টে যোগ করুন — বাকি কাজ আমাদের।
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-muted">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="খুঁজুন... (যেমন Netflix)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface border border-border text-foreground text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === cat
                  ? "bg-[#4f46e5] text-white shadow-sm"
                  : "bg-surface text-muted hover:text-foreground border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const currentPlanIndex = selectedDurations[product.id] || 0;
            const activePlan =
              product.plans[currentPlanIndex] || product.plans[0];

            return (
              <div
                key={product.id}
                className="bg-surface border border-border rounded-2xl p-5 flex flex-col justify-between relative group hover:border-primary/50 transition-all shadow-sm"
              >
                {product.badge && (
                  <span className="absolute top-4 right-4 bg-primary/10 text-primary border border-primary/20 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                    {product.badge}
                  </span>
                )}

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl ${product.logoBg} flex items-center justify-center text-white font-bold text-base shadow-sm`}
                    >
                      {product.logo}
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-foreground">
                        {product.title}
                      </h3>
                      <p className="text-xs text-muted">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border">
                    {product.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs text-muted"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 bg-background p-1.5 rounded-xl border border-border">
                    {product.plans.map((plan, pIdx) => (
                      <button
                        key={pIdx}
                        onClick={() => handlePlanSelect(product.id, pIdx)}
                        className={`py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                          currentPlanIndex === pIdx
                            ? "bg-primary text-white"
                            : "text-muted hover:text-foreground"
                        }`}
                      >
                        {plan.duration}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 space-y-4 mt-4 border-t border-border">
                  <div className="flex items-baseline justify-between">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-extrabold text-foreground">
                        {activePlan.price}
                      </span>
                      <span className="text-xs text-muted line-through">
                        {activePlan.oldPrice}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                      {activePlan.discount}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button className="flex-1 bg-[#4f46e5] hover:bg-[#4338ca] text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors text-center">
                      এখনই কিনুন
                    </button>
                    <button
                      aria-label="Add to cart"
                      className="w-10 h-10 bg-background hover:bg-border border border-border rounded-xl flex items-center justify-center text-muted hover:text-foreground transition-colors shrink-0"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeProduct;
