"use client";

import Link from "next/link";
import { Sparkles, ShoppingCart, Menu, X, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");

    if (storedTheme === "light") {
      setIsDarkMode(false);
      document.documentElement.classList.remove("dark");
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = openMenu ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [openMenu]);

  const handleThemeSwitch = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDarkMode(true);
    }
  };

  const navItems = [
    { title: "প্রোডাক্ট", path: "#products" },
    { title: "কেন আমরা", path: "#why-us" },
    { title: "কীভাবে কিনবেন", path: "#how-to-buy" },
    { title: "প্রশ্নোত্তর", path: "#faq" },
  ];

  return (
    <div className="sticky top-0 z-50 w-full">
      <div className="bg-indigo-600 px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
        <p className="flex items-center justify-center gap-2">
          <span>🔥</span>
          <span>
            প্রথম অর্ডারে ১০% ছাড় — কোড:{" "}
            <strong className="font-bold">SUBBD10</strong>
          </span>
        </p>
      </div>

      <div className="w-full bg-white text-zinc-900 dark:bg-[#070610] dark:text-zinc-100">
        <div className="container-width">
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/"
              onClick={() => setOpenMenu(false)}
              className="flex items-center gap-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Sparkles className="h-5 w-5" />
              </div>

              <div className="flex items-baseline text-xl font-bold tracking-tight">
                <span>Subscribe</span>
                <span className="text-indigo-600 dark:text-indigo-400">BD</span>
              </div>
            </Link>

            <div className="hidden items-center gap-7 md:flex">
              <div className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                {navItems.map((el) => (
                  <Link
                    key={el.path}
                    href={el.path}
                    className="hover:text-indigo-600 dark:hover:text-white"
                  >
                    {el.title}
                  </Link>
                ))}
              </div>

              <button
                onClick={handleThemeSwitch}
                aria-label="Toggle Theme"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full bg-amber-400 ${
                    isDarkMode ? "" : "rotate-180"
                  }`}
                />
              </button>

              <button className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white">
                <ShoppingCart className="h-4 w-4" />
                <span>কার্ট ০</span>
              </button>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={handleThemeSwitch}
                aria-label="Toggle Theme"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-900"
              >
                <span
                  className={`inline-block h-3.5 w-3.5 rounded-full bg-amber-400 ${
                    isDarkMode ? "" : "rotate-180"
                  }`}
                />
              </button>

              <button className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white">
                <ShoppingCart className="h-4 w-4" />
                <span>০</span>
              </button>

              <button
                onClick={() => setOpenMenu((prev) => !prev)}
                aria-label={openMenu ? "Close Menu" : "Open Menu"}
                aria-expanded={openMenu}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <span
                  className={`transition-transform duration-300 ${
                    openMenu ? "rotate-90" : "rotate-0"
                  }`}
                >
                  {openMenu ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div
          className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out md:hidden ${
            openMenu
              ? "grid-rows-[1fr] opacity-100"
              : "grid-rows-[0fr] opacity-0"
          }`}
          aria-hidden={!openMenu}
        >
          <div className="min-h-0">
            <div className="border-t border-zinc-100 bg-zinc-50 px-4 pb-5 pt-4 dark:border-zinc-800 dark:bg-[#0c0b18]">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Navigation
                </p>

                <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  SubscribeBD
                </span>
              </div>

              <div className="space-y-1">
                {navItems.map((el, idx) => (
                  <Link
                    key={el.path}
                    href={el.path}
                    onClick={() => setOpenMenu(false)}
                    tabIndex={openMenu ? 0 : -1}
                    className="flex items-center justify-between rounded-lg px-3 py-3.5 text-sm font-medium text-zinc-700 transition-colors duration-200 hover:bg-white hover:text-indigo-600 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white"
                    style={{
                      transitionDelay: openMenu ? `${idx * 45}ms` : "0ms",
                    }}
                  >
                    {el.title}
                    <ChevronRight size={17} className="text-zinc-400" />
                  </Link>
                ))}
              </div>

              <div className="mt-4 rounded-lg bg-indigo-600 p-4 text-white">
                <p className="text-sm font-semibold">প্রথম অর্ডারে ১০% ছাড়!</p>
                <p className="mt-1 text-xs text-indigo-100">
                  আপনার অর্ডারে ব্যবহার করুন SUBBD10 কোড।
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
