"use client";

import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
  Zap,
  Headphones,
  ShoppingCart,
  Star,
  Minus,
  Plus,
  Package,
  Clock,
  RefreshCw,
  CheckCircle2,
  ShoppingBag,
} from "lucide-react";
import { getProductById, products } from "@/components/utils/data";


export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const product = getProductById(params.id);

  const [selectedPlan, setSelectedPlan] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  const selectedPrice =
    product?.plans?.[selectedPlan]?.price ?? product?.price ?? 0;

  const discount = product
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0;

  const relatedProducts = useMemo(() => {
    if (!product) return [];

    return products
      .filter(
        (item) => item.category === product.category && item.id !== product.id,
      )
      .slice(0, 3);
  }, [product]);

  const addToCart = (goToCart = false) => {
    if (!product) return;

    setAdding(true);

    try {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");

      const existingIndex = cart.findIndex(
        (item) =>
          item.id === product.id &&
          item.plan === product.plans[selectedPlan].name,
      );

      if (existingIndex !== -1) {
        cart[existingIndex].quantity += quantity;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          logo: product.logo,
          color: product.color,
          category: product.category,
          price: selectedPrice,
          plan: product.plans[selectedPlan].name,
          quantity,
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      if (goToCart) {
        router.push("/cart");
      } else {
        window.dispatchEvent(new Event("cartUpdated"));
        setAdding(false);
        alert("প্রোডাক্টটি সফলভাবে কার্টে যোগ হয়েছে!");
      }
    } catch (error) {
      console.error("Cart error:", error);
      alert("কার্টে যোগ করা সম্ভব হয়নি। আবার চেষ্টা করুন।");
      setAdding(false);
    }
  };

  if (!product) {
    return (
      <main className="container-width flex min-h-[65vh] flex-col items-center justify-center text-center">
        <Package className="h-14 w-14 text-muted" />

        <h2 className="mt-5 text-2xl font-bold">প্রোডাক্ট পাওয়া যায়নি</h2>

        <p className="mt-2 text-sm text-muted">
          আপনি যে প্রোডাক্টটি খুঁজছেন সেটি পাওয়া যাচ্ছে না।
        </p>

        <Link
          href="/products"
          className="mt-6 rounded-xl bg-[#171923] px-6 py-3 text-sm font-bold text-white dark:bg-white dark:text-[#171923]"
        >
          সকল প্রোডাক্ট দেখুন
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-14 pb-20 text-foreground">
      <div className="container-width">
        <div className="mb-7 flex flex-wrap items-center gap-2 text-xs text-muted">
          <Link href="/" className="hover:text-emerald-600">
            হোম
          </Link>

          <span>/</span>

          <Link href="/products" className="hover:text-emerald-600">
            সকল প্রোডাক্ট
          </Link>

          <span>/</span>

          <span className="font-semibold text-foreground">{product.name}</span>
        </div>

        <Link
          href="/products"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-emerald-600"
        >
          <ArrowLeft className="h-4 w-4" />
          প্রোডাক্টে ফিরে যান
        </Link>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden rounded-3xl border border-border bg-[#f3f5f7] dark:bg-[#191f2b] sm:min-h-[480px]">
            {product.badge && (
              <span className="absolute left-6 top-6 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-bold text-white">
                {product.badge}
              </span>
            )}

            <div
              className={`flex h-32 w-32 items-center justify-center rounded-[32px] text-5xl font-extrabold text-white shadow-xl ${product.color}`}
            >
              {product.logo}
            </div>

            <div className="absolute bottom-6 right-6 flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#171923] shadow-sm dark:bg-[#252c39] dark:text-white">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {product.rating} / 5
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-600">
                {product.category}
              </span>

              {product.popular && (
                <span className="rounded-lg bg-amber-500/10 px-3 py-1.5 text-xs font-bold text-amber-600">
                  জনপ্রিয় প্রোডাক্ট
                </span>
              )}
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              {product.fullDescription || product.description}
            </p>

            <div className="mt-5 flex items-center gap-2 text-sm">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((item) => (
                  <Star
                    key={item}
                    className={`h-4 w-4 ${
                      item <= Math.round(product.rating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted"
                    }`}
                  />
                ))}
              </div>

              <span className="font-bold">{product.rating}</span>
              <span className="text-muted">কাস্টমার রেটিং</span>
            </div>

            <div className="my-6 border-t border-border" />

            <div>
              <p className="text-xs font-medium text-muted">
                নির্বাচিত প্ল্যানের মূল্য
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span className="text-3xl font-extrabold">
                  ৳{selectedPrice}
                </span>

                {selectedPlan === 0 && (
                  <>
                    <span className="text-base text-muted line-through">
                      ৳{product.oldPrice}
                    </span>

                    <span className="rounded-lg bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-600">
                      {discount}% ছাড়
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="mt-7">
              <h3 className="mb-3 text-sm font-bold">
                সাবস্ক্রিপশনের মেয়াদ নির্বাচন করুন
              </h3>

              <div className="grid grid-cols-3 gap-3">
                {product.plans.map((plan, index) => (
                  <button
                    key={plan.name}
                    onClick={() => setSelectedPlan(index)}
                    className={`rounded-xl border p-3 text-center transition-all ${
                      selectedPlan === index
                        ? "border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500"
                        : "border-border bg-surface hover:border-emerald-500/50"
                    }`}
                  >
                    <span className="block text-xs font-semibold text-muted">
                      {plan.name}
                    </span>

                    <span className="mt-2 block text-base font-extrabold">
                      ৳{plan.price}
                    </span>

                    {selectedPlan === index && (
                      <CheckCircle2 className="mx-auto mt-2 h-4 w-4 text-emerald-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between">
              <span className="text-sm font-bold">পরিমাণ নির্বাচন</span>

              <div className="flex items-center gap-4 rounded-xl border border-border bg-surface p-1.5">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-background disabled:opacity-30"
                >
                  <Minus className="h-4 w-4" />
                </button>

                <span className="min-w-5 text-center text-sm font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  disabled={quantity >= 10}
                  className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-background disabled:opacity-30"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl bg-background p-4">
              <span className="text-sm font-semibold text-muted">
                সর্বমোট মূল্য
              </span>

              <span className="text-xl font-extrabold text-emerald-600">
                ৳{selectedPrice * quantity}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                onClick={() => addToCart(true)}
                disabled={adding}
                className="flex h-13 min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white transition hover:bg-emerald-700 disabled:opacity-60"
              >
                <Zap className="h-4 w-4" />
                এখনই কিনুন
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => addToCart(false)}
                disabled={adding}
                className="flex h-13 min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm font-bold transition hover:border-emerald-500 hover:text-emerald-600 disabled:opacity-60"
              >
                <ShoppingCart className="h-4 w-4" />
                {adding ? "যোগ হচ্ছে..." : "কার্টে যোগ করুন"}
              </button>
            </div>

            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-border pt-6">
              <div className="text-center">
                <ShieldCheck className="mx-auto h-5 w-5 text-emerald-600" />
                <p className="mt-2 text-[10px] font-semibold text-muted sm:text-xs">
                  নিরাপদ অর্ডার
                </p>
              </div>

              <div className="text-center">
                <Zap className="mx-auto h-5 w-5 text-amber-500" />
                <p className="mt-2 text-[10px] font-semibold text-muted sm:text-xs">
                  দ্রুত ডেলিভারি
                </p>
              </div>

              <div className="text-center">
                <Headphones className="mx-auto h-5 w-5 text-blue-500" />
                <p className="mt-2 text-[10px] font-semibold text-muted sm:text-xs">
                  কাস্টমার সাপোর্ট
                </p>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-16">
          <div className="mb-6">
            <h2 className="text-2xl font-extrabold">
              প্রোডাক্টের বিশেষ সুবিধা
            </h2>

            <p className="mt-2 text-sm text-muted">
              এই সাবস্ক্রিপশনের মাধ্যমে যেসব সুবিধা পাবেন
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 rounded-xl border border-border bg-surface p-5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
                  <Check className="h-5 w-5 text-emerald-600" />
                </div>

                <p className="text-sm font-semibold">{feature}</p>
              </div>
            ))}
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <div className="mb-6 flex items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-extrabold">সম্পর্কিত প্রোডাক্ট</h2>

                <p className="mt-2 text-sm text-muted">
                  আপনার পছন্দ হতে পারে এমন আরও কিছু প্রোডাক্ট
                </p>
              </div>

              <Link
                href="/products"
                className="flex shrink-0 items-center gap-1 text-xs font-bold text-emerald-600"
              >
                সব দেখুন <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((item) => (
                <Link
                  href={`/products/${item.id}`}
                  key={item.id}
                  className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition hover:border-emerald-500/50"
                >
                  <div
                    className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl text-xl font-extrabold text-white ${item.color}`}
                  >
                    {item.logo}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold">{item.name}</h3>

                    <p className="mt-1 text-xs text-muted">{item.category}</p>

                    <p className="mt-2 font-extrabold text-emerald-600">
                      ৳{item.price}
                    </p>
                  </div>

                  <ArrowRight className="h-4 w-4 shrink-0 text-muted transition group-hover:text-emerald-600" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
