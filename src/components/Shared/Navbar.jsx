"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  ShoppingCart,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  ArrowUpRight,
  LogOut,
  User,
  LayoutDashboard,
} from "lucide-react";
import { useAuth } from "../AuthProvider/AuthContext";

const Navbar = () => {
  const { user, logout, loading } = useAuth();
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);
  const [openProfileDropdown, setOpenProfileDropdown] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const darkMode = storedTheme !== "light";

    setIsDarkMode(darkMode);
    document.documentElement.classList.toggle("dark", darkMode);
  }, []);

  useEffect(() => {
    document.body.style.overflow = openMenu ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [openMenu]);

  useEffect(() => {
    setOpenMenu(false);
    setOpenProfileDropdown(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenProfileDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleThemeSwitch = () => {
    const nextTheme = !isDarkMode;

    setIsDarkMode(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem("theme", nextTheme ? "dark" : "light");
  };

  const handleLogoutClick = async () => {
    setOpenProfileDropdown(false);
    setOpenMenu(false);
    await logout();
  };

  const navItems = [
    { title: "প্রোডাক্ট", path: "/products" },
    { title: "কেন আমরা", path: "/why-us" },
    { title: "কীভাবে কিনবেন", path: "/how-to-buy" },
    { title: "প্রশ্নোত্তর", path: "/faq" },
  ];

  const isActive = (path) => {
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const userInitial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="sticky top-0 z-50 w-full">
      <div className="bg-indigo-600 px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
        <p className="flex items-center justify-center gap-2">
          <span className="animate-pulse">🔥</span>
          <span>
            প্রথম অর্ডারে ১০% ছাড় — কোড:{" "}
            <strong className="font-bold">SUBBD10</strong>
          </span>
        </p>
      </div>

      <div className="w-full border-b border-zinc-100/80 bg-white/95 text-zinc-900 shadow-sm backdrop-blur-xl transition-colors duration-300 dark:border-white/5 dark:bg-[#070610]/95 dark:text-zinc-100">
        <div className="container-width">
          <div className="flex h-16 items-center justify-between">
            <Link
              href="/"
              onClick={() => setOpenMenu(false)}
              className="group flex shrink-0 items-center gap-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-indigo-500/30">
                <Sparkles className="h-5 w-5" />
              </div>

              <div className="flex items-baseline text-xl font-bold tracking-tight">
                <span>Subscribe</span>
                <span className="text-indigo-600 dark:text-indigo-400">BD</span>
              </div>
            </Link>

            <div className="hidden items-center gap-5 md:flex">
              <nav className="flex items-center gap-1">
                {navItems.map((item) => {
                  const active = isActive(item.path);

                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      aria-current={active ? "page" : undefined}
                      className={`group relative rounded-lg px-3 py-2.5 text-sm font-semibold transition-all duration-300 ${
                        active
                          ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
                          : "text-zinc-600 hover:bg-zinc-50 hover:text-indigo-600 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-indigo-400"
                      }`}
                    >
                      {item.title}

                      <span
                        className={`absolute bottom-0 left-3 right-3 h-[2px] origin-center rounded-full bg-indigo-600 transition-transform duration-300 dark:bg-indigo-400 ${
                          active
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={handleThemeSwitch}
                  aria-label="Toggle Theme"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 transition-all duration-300 hover:scale-105 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800"
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.35)] transition-transform duration-300 ${
                      isDarkMode ? "rotate-0" : "rotate-180"
                    }`}
                  />
                </button>

                <button className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm font-semibold text-zinc-800 transition-all duration-300 hover:border-indigo-300 hover:bg-indigo-50/50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-800">
                  <ShoppingCart className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <span>কার্ট ০</span>
                </button>

                {loading ? (
                  <div className="h-9 w-24 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
                ) : user ? (
                  <div className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setOpenProfileDropdown((prev) => !prev)}
                      className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm font-semibold text-zinc-800 transition-all duration-200 hover:border-indigo-300 hover:bg-indigo-50/60 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-indigo-500/40"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                        {userInitial}
                      </span>
                      <span className="max-w-[110px] truncate">
                        {user?.name || "প্রোফাইল"}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-zinc-500 transition-transform duration-200 ${
                          openProfileDropdown ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {openProfileDropdown && (
                      <div className="absolute right-0 mt-2 w-56 rounded-xl border border-zinc-200/80 bg-white p-1.5 shadow-xl shadow-zinc-200/50 dark:border-white/10 dark:bg-[#0e0d1c] dark:shadow-none">
                        <div className="border-b border-zinc-100 px-3 py-2 dark:border-zinc-800/80">
                          <p className="truncate text-sm font-bold text-zinc-900 dark:text-white">
                            {user?.name}
                          </p>
                          <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                            {user?.email}
                          </p>
                        </div>

                        <div className="py-1">
                          <Link
                            href="/profile"
                            onClick={() => setOpenProfileDropdown(false)}
                            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-indigo-600 dark:text-zinc-300 dark:hover:bg-zinc-800/80 dark:hover:text-indigo-400"
                          >
                            <User className="h-4 w-4" />
                            <span>আমার প্রোফাইল</span>
                          </Link>

                          <Link
                            href="/dashboard"
                            onClick={() => setOpenProfileDropdown(false)}
                            className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-indigo-600 dark:text-zinc-300 dark:hover:bg-zinc-800/80 dark:hover:text-indigo-400"
                          >
                            <LayoutDashboard className="h-4 w-4" />
                            <span>ড্যাশবোর্ড</span>
                          </Link>
                        </div>

                        <div className="border-t border-zinc-100 pt-1 dark:border-zinc-800/80">
                          <button
                            type="button"
                            onClick={handleLogoutClick}
                            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                          >
                            <LogOut className="h-4 w-4" />
                            <span>লগআউট</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href="/login"
                    className="group flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30 active:translate-y-0"
                  >
                    <span>Try Now</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={handleThemeSwitch}
                aria-label="Toggle Theme"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 transition-all duration-300 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800"
              >
                <span
                  className={`inline-block h-3.5 w-3.5 rounded-full bg-amber-400 transition-transform duration-300 ${
                    isDarkMode ? "rotate-0" : "rotate-180"
                  }`}
                />
              </button>

              <button className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-sm font-semibold text-zinc-800 transition-all duration-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                <ShoppingCart className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <span>০</span>
              </button>

              <button
                onClick={() => setOpenMenu((prev) => !prev)}
                aria-label={openMenu ? "Close Menu" : "Open Menu"}
                aria-expanded={openMenu}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-700 transition-all duration-300 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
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

                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  SubscribeBD
                </span>
              </div>

              <nav className="space-y-1">
                {navItems.map((item, index) => {
                  const active = isActive(item.path);

                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setOpenMenu(false)}
                      tabIndex={openMenu ? 0 : -1}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-semibold transition-all duration-300 ${
                        active
                          ? "border-indigo-100 bg-indigo-50 text-indigo-600 shadow-sm dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-400"
                          : "border-transparent text-zinc-700 hover:border-zinc-100 hover:bg-white hover:text-indigo-600 dark:text-zinc-300 dark:hover:border-white/5 dark:hover:bg-zinc-900 dark:hover:text-indigo-400"
                      }`}
                      style={{
                        transitionDelay: openMenu ? `${index * 45}ms` : "0ms",
                      }}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`h-2 w-2 rounded-full transition-all duration-300 ${
                            active
                              ? "scale-100 bg-indigo-600 shadow-[0_0_8px_rgba(79,70,229,0.5)] dark:bg-indigo-400"
                              : "scale-75 bg-zinc-300 group-hover:scale-100 group-hover:bg-indigo-400 dark:bg-zinc-700"
                          }`}
                        />
                        {item.title}
                      </span>

                      <ChevronRight
                        size={17}
                        className={`transition-all duration-300 group-hover:translate-x-1 ${
                          active
                            ? "text-indigo-600 dark:text-indigo-400"
                            : "text-zinc-400"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              {!loading && user ? (
                <div className="mt-3 rounded-xl border border-zinc-200/80 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/90">
                  <div className="mb-2.5 flex items-center gap-2.5 border-b border-zinc-100 pb-2.5 dark:border-zinc-800">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                      {userInitial}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-zinc-900 dark:text-white">
                        {user?.name}
                      </p>
                      <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                        {user?.email}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <Link
                      href="/profile"
                      onClick={() => setOpenMenu(false)}
                      tabIndex={openMenu ? 0 : -1}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-indigo-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      <User className="h-4 w-4" />
                      <span>আমার প্রোফাইল</span>
                    </Link>

                    <Link
                      href="/dashboard"
                      onClick={() => setOpenMenu(false)}
                      tabIndex={openMenu ? 0 : -1}
                      className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-indigo-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      <span>ড্যাশবোর্ড</span>
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogoutClick}
                      tabIndex={openMenu ? 0 : -1}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>লগআউট</span>
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setOpenMenu(false)}
                  tabIndex={openMenu ? 0 : -1}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all duration-300 hover:bg-indigo-700"
                >
                  <span>Try Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              )}

              <div className="mt-4 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 p-4 text-white shadow-lg shadow-indigo-500/15">
                <p className="text-sm font-bold">প্রথম অর্ডারে ১০% ছাড়!</p>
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
