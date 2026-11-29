"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

export default function CartPage() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const loadCart = () => {
      setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
    };

    loadCart();

    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, []);

  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const increaseQuantity = (index) => {
    const updated = [...cart];
    updated[index].quantity += 1;
    updateCart(updated);
  };

  const decreaseQuantity = (index) => {
    const updated = [...cart];

    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1;
      updateCart(updated);
    }
  };

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    updateCart(updated);
  };

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <main className="min-h-screen pt-14 pb-20 text-foreground">
      <div className="container-width">
        <div className="mb-8">
          <Link
            href="/products"
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-emerald-600"
          >
            <ArrowLeft className="h-4 w-4" />
            কেনাকাটায় ফিরে যান
          </Link>

          <h1 className="text-3xl font-extrabold">আমার শপিং কার্ট</h1>

          <p className="mt-2 text-sm text-muted">
            আপনার পছন্দের প্রোডাক্টগুলো এখানে রয়েছে।
          </p>
        </div>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_360px]">
            {/* Cart Items */}
            <div className="space-y-4">
              {cart.map((item, index) => (
                <div
                  key={`${item.id}-${item.plan}`}
                  className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 sm:flex-row sm:items-center"
                >
                  <div
                    className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-2xl font-extrabold text-white ${item.color}`}
                  >
                    {item.logo}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold">{item.name}</h3>

                    <p className="mt-1 text-xs text-muted">{item.category}</p>

                    <p className="mt-1 text-xs font-semibold text-emerald-600">
                      প্ল্যান: {item.plan}
                    </p>

                    <p className="mt-2 text-sm font-extrabold">৳{item.price}</p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="flex items-center gap-3 rounded-lg border border-border p-1">
                      <button
                        onClick={() => decreaseQuantity(index)}
                        className="flex h-7 w-7 items-center justify-center rounded hover:bg-background"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>

                      <span className="min-w-4 text-center text-sm font-bold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(index)}
                        className="flex h-7 w-7 items-center justify-center rounded hover:bg-background"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <p className="font-extrabold text-emerald-600">
                      ৳{item.price * item.quantity}
                    </p>

                    <button
                      onClick={() => removeItem(index)}
                      className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      সরিয়ে ফেলুন
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="h-fit rounded-2xl border border-border bg-surface p-6">
              <h2 className="text-lg font-extrabold">অর্ডারের বিবরণ</h2>

              <div className="mt-6 flex justify-between text-sm">
                <span className="text-muted">মোট প্রোডাক্ট</span>
                <span className="font-bold">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)} টি
                </span>
              </div>

              <div className="mt-4 flex justify-between text-sm">
                <span className="text-muted">সাবটোটাল</span>
                <span className="font-bold">৳{subtotal}</span>
              </div>

              <div className="my-5 border-t border-border" />

              <div className="flex items-center justify-between">
                <span className="font-bold">সর্বমোট</span>
                <span className="text-2xl font-extrabold text-emerald-600">
                  ৳{subtotal}
                </span>
              </div>

              <button
                onClick={() => alert("Checkout পেজ এখনো তৈরি করা হয়নি।")}
                className="mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 text-sm font-bold text-white transition hover:bg-emerald-700"
              >
                অর্ডার সম্পন্ন করুন
                <ArrowRight className="h-4 w-4" />
              </button>

              <p className="mt-4 text-center text-xs leading-5 text-muted">
                অর্ডার সম্পন্ন করার আগে আপনার প্রোডাক্ট ও মূল্য যাচাই করুন।
              </p>
            </aside>
          </div>
        ) : (
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface px-5 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-background">
              <ShoppingCart className="h-9 w-9 text-muted" />
            </div>

            <h2 className="mt-5 text-xl font-extrabold">আপনার কার্ট খালি!</h2>

            <p className="mt-2 text-sm text-muted">
              এখনো কোনো প্রোডাক্ট কার্টে যোগ করেননি।
            </p>

            <Link
              href="/products"
              className="mt-6 flex items-center gap-2 rounded-xl bg-[#171923] px-6 py-3 text-sm font-bold text-white dark:bg-white dark:text-[#171923]"
            >
              <ShoppingBag className="h-4 w-4" />
              প্রোডাক্ট দেখুন
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
