"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ArrowUpDown,
  ArrowRight,
  Star,
  ShieldCheck,
  Zap,
  Headphones,
  X,
  SlidersHorizontal,
  PackageSearch,
  Check,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "ChatGPT Plus",
    category: "AI Tools",
    description: "দ্রুত উত্তর, উন্নত AI সুবিধা এবং স্মার্ট প্রোডাক্টিভিটি।",
    price: 499,
    oldPrice: 650,
    logo: "C",
    color: "bg-emerald-600",
    popular: true,
    rating: 4.9,
    badge: "সর্বাধিক বিক্রিত",
  },
  {
    id: 2,
    name: "Canva Pro",
    category: "Design",
    description: "প্রফেশনাল ডিজাইন এবং প্রিমিয়াম ক্রিয়েটিভ টুলস ব্যবহার করুন।",
    price: 199,
    oldPrice: 350,
    logo: "Ca",
    color: "bg-violet-600",
    popular: true,
    rating: 4.9,
    badge: "জনপ্রিয়",
  },
  {
    id: 3,
    name: "Netflix Premium",
    category: "Entertainment",
    description: "উপভোগ করুন জনপ্রিয় সিনেমা, সিরিজ এবং এক্সক্লুসিভ কনটেন্ট।",
    price: 299,
    oldPrice: 450,
    logo: "N",
    color: "bg-red-600",
    popular: true,
    rating: 4.8,
    badge: "ট্রেন্ডিং",
  },
  {
    id: 4,
    name: "Gemini Advanced",
    category: "AI Tools",
    description: "Google-এর শক্তিশালী AI সুবিধায় কাজ করুন আরও সহজে।",
    price: 399,
    oldPrice: 550,
    logo: "G",
    color: "bg-blue-600",
    popular: false,
    rating: 4.8,
    badge: null,
  },
  {
    id: 5,
    name: "Spotify Premium",
    category: "Entertainment",
    description: "বিজ্ঞাপন ছাড়াই শুনুন পছন্দের গান, যেকোনো সময়।",
    price: 149,
    oldPrice: 250,
    logo: "S",
    color: "bg-green-600",
    popular: false,
    rating: 4.9,
    badge: null,
  },
  {
    id: 6,
    name: "YouTube Premium",
    category: "Entertainment",
    description: "বিজ্ঞাপনমুক্ত ভিডিও এবং ব্যাকগ্রাউন্ড প্লেব্যাক সুবিধা।",
    price: 179,
    oldPrice: 300,
    logo: "YT",
    color: "bg-red-500",
    popular: true,
    rating: 4.9,
    badge: "জনপ্রিয়",
  },
  {
    id: 7,
    name: "Adobe Creative Cloud",
    category: "Design",
    description: "এক জায়গায় ব্যবহার করুন প্রফেশনাল ক্রিয়েটিভ অ্যাপ্লিকেশন।",
    price: 599,
    oldPrice: 800,
    logo: "A",
    color: "bg-rose-600",
    popular: false,
    rating: 4.7,
    badge: null,
  },
  {
    id: 8,
    name: "NordVPN",
    category: "Security",
    description: "সুরক্ষিত রাখুন আপনার অনলাইন পরিচয় ও ইন্টারনেট সংযোগ।",
    price: 249,
    oldPrice: 399,
    logo: "N",
    color: "bg-sky-600",
    popular: false,
    rating: 4.8,
    badge: null,
  },
];

const categories = [
  { name: "All Products", label: "সকল প্রোডাক্ট" },
  { name: "AI Tools", label: "AI সাবস্ক্রিপশন" },
  { name: "Design", label: "ডিজাইন টুলস" },
  { name: "Entertainment", label: "বিনোদন" },
  { name: "Security", label: "নিরাপত্তা" },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "নিরাপদ অর্ডার",
    description: "নির্ভরযোগ্য পেমেন্ট ব্যবস্থা",
    color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10",
  },
  {
    icon: Zap,
    title: "দ্রুত ডেলিভারি",
    description: "অল্প সময়েই সাবস্ক্রিপশন",
    color: "text-amber-600 bg-amber-50 dark:bg-amber-500/10",
  },
  {
    icon: Headphones,
    title: "সাপোর্ট সুবিধা",
    description: "প্রয়োজনে পাশে আছি",
    color: "text-blue-600 bg-blue-50 dark:bg-blue-500/10",
  },
];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Products" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      result.sort((a, b) => Number(b.popular) - Number(a.popular));
    }

    return result;
  }, [activeCategory, search, sort]);

  const resetFilters = () => {
    setActiveCategory("All Products");
    setSearch("");
    setSort("popular");
  };

  const hasFilters = activeCategory !== "All Products" || search !== "";

  return (
    <main className="min-h-screen  pb-20 text-foreground">
      <section className="container-width">
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative w-full sm:max-w-[360px]">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="প্রোডাক্ট খুঁজুন..."
              className="h-11 w-full rounded-lg border border-border bg-surface pl-10 pr-10 text-[13px] text-foreground outline-none placeholder:text-muted focus:border-emerald-500/60"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="সার্চ মুছুন"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="relative w-full sm:w-[190px]">
            <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-11 w-full appearance-none rounded-lg border border-border bg-surface pl-9 pr-8 text-[13px] font-medium text-foreground outline-none focus:border-emerald-500/60"
            >
              <option value="popular">সর্বাধিক জনপ্রিয়</option>
              <option value="low">দাম: কম থেকে বেশি</option>
              <option value="high">দাম: বেশি থেকে কম</option>
              <option value="rating">সর্বোচ্চ রেটিং</option>
            </select>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {categories.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveCategory(item.name)}
              className={`rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm ${
                activeCategory === item.name
                  ? "bg-[#171923] text-white dark:bg-white dark:text-[#171923]"
                  : "border border-border bg-background text-muted hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 mt-6">
          <div>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-emerald-600" />
              <h2 className="text-xl font-bold text-foreground">
                সকল সাবস্ক্রিপশন
              </h2>
            </div>

            <p className="mt-1 text-sm text-muted">
              আপনার পছন্দ অনুযায়ী সার্ভিসটি বেছে নিন
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-surface px-3 py-2 text-xs font-semibold text-muted">
              মোট {filteredProducts.length} টি প্রোডাক্ট
            </span>

            {hasFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700"
              >
                <X className="h-3.5 w-3.5" />
                ফিল্টার মুছুন
              </button>
            )}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-200 hover:border-emerald-500/50"
              >
                <div className="relative flex h-[180px] items-center justify-center bg-[#f3f5f7] dark:bg-[#191f2b]">
                  {product.badge && (
                    <span className="absolute left-4 top-4 rounded-md bg-emerald-600 px-2.5 py-1.5 text-[10px] font-bold text-white">
                      {product.badge}
                    </span>
                  )}

                  <div
                    className={`flex h-[76px] w-[76px] items-center justify-center rounded-[21px] ${product.color} text-3xl font-extrabold text-white`}
                  >
                    {product.logo}
                  </div>

                  <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-xs font-bold text-[#171923] dark:bg-[#252c39] dark:text-white">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {product.rating}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                      {
                        categories.find(
                          (item) => item.name === product.category,
                        )?.label
                      }
                    </span>

                    {product.popular && (
                      <span className="shrink-0 text-[10px] font-semibold text-muted">
                        জনপ্রিয়
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-foreground">
                    {product.name}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-xs leading-6 text-muted">
                    {product.description}
                  </p>

                  <div className="mt-5 border-t border-border pt-4">
                    <p className="text-xs text-muted">শুরু হচ্ছে</p>

                    <div className="mt-1 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-extrabold text-foreground">
                          ৳{product.price}
                        </span>

                        <span className="text-xs text-muted line-through">
                          ৳{product.oldPrice}
                        </span>
                      </div>

                      <span className="rounded-md bg-emerald-500/10 px-2 py-1 text-[10px] font-bold text-emerald-600">
                        {Math.round(
                          ((product.oldPrice - product.price) /
                            product.oldPrice) *
                            100,
                        )}
                        % ছাড়
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/products/${product.id}`}
                    className="mt-5 flex h-11 items-center justify-center gap-2 rounded-xl bg-[#171923] text-xs font-bold text-white transition-colors hover:bg-emerald-600 dark:bg-white dark:text-[#171923] dark:hover:bg-emerald-500 dark:hover:text-white"
                  >
                    বিস্তারিত দেখুন
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface px-5 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-background">
              <PackageSearch className="h-7 w-7 text-muted" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-foreground">
              কোনো প্রোডাক্ট পাওয়া যায়নি
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
              অন্য কোনো নাম দিয়ে সার্চ করুন অথবা ক্যাটাগরি পরিবর্তন করে দেখুন।
            </p>

            <button
              onClick={resetFilters}
              className="mt-5 flex items-center gap-2 rounded-xl bg-[#171923] px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-emerald-600 dark:bg-white dark:text-[#171923]"
            >
              <Check className="h-4 w-4" />
              সব প্রোডাক্ট দেখুন
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
