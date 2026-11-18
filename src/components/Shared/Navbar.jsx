"use client";
import Link from "next/link";
import { Sparkles, ShoppingCart, Menu, X } from "lucide-react";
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
    <header className="w-full sticky top-0 z-50">
      <div className="w-full bg-[#5045EF] text-white text-xs sm:text-sm py-2 px-4 text-center font-medium tracking-wide">
        <p className="flex items-center justify-center gap-1.5">
          <span>🔥</span>
          <span>
            প্রথম অর্ডারে ১০% ছাড় — কোড:{" "}
            <strong className="font-bold tracking-wider">SUBBD10</strong>
          </span>
        </p>
      </div>

      <nav className="w-full bg-[#EFF0FE] dark:bg-[#070610] border-b border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
        <div className="container-width">
          <div className="flex items-center justify-between h-14">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#4f46e5] flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5 fill-current" />
              </div>
              <div className="flex items-baseline gap-1 text-2xl font-bold tracking-tight">
                <span>Subscribe</span>
                <span className="text-[#3b82f6] dark:text-[#60a5fa]">BD</span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <div className="flex items-center gap-7 text-[15px] font-medium text-zinc-600 dark:text-zinc-300">
                {navItems.map((el, idx) => (
                  <Link
                    key={idx}
                    href={el.path}
                    className="hover:text-indigo-600 dark:hover:text-white transition-colors"
                  >
                    {el.title}
                  </Link>
                ))}
              </div>

              <button
                onClick={handleThemeSwitch}
                aria-label="Toggle Theme"
                className="w-10 h-10 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center transition-colors"
              >
                <span
                  className={`w-4 h-4 rounded-full inline-block transition-transform duration-200 ${isDarkMode ? "rotate-0" : "rotate-180"} bg-amber-400`}
                />
              </button>

              <button className="flex items-center gap-2 bg-[#4f46e5] hover:bg-[#4338ca] text-white font-medium px-5 py-2.5 rounded-xl transition-colors">
                <ShoppingCart className="w-4 h-4" />
                <span>কার্ট ০</span>
              </button>
            </div>

            <div className="flex items-center gap-3 md:hidden">
              <button
                onClick={handleThemeSwitch}
                aria-label="Toggle Theme"
                className="w-9 h-9 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center"
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full inline-block transition-transform duration-200 ${isDarkMode ? "rotate-0" : "rotate-180"} bg-amber-400`}
                />
              </button>

              <button className="flex items-center gap-1.5 bg-[#4f46e5] text-white text-sm font-medium px-3.5 py-2 rounded-xl">
                <ShoppingCart className="w-4 h-4" />
                <span>০</span>
              </button>

              <button
                onClick={() => setOpenMenu(!openMenu)}
                className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
                aria-label="Open Menu"
              >
                {openMenu ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {openMenu && (
          <div className="md:hidden bg-white dark:bg-[#070610] border-t border-zinc-200 dark:border-zinc-800 px-4 pt-3 pb-5 space-y-3">
            {navItems.map((el, idx) => (
              <Link
                key={idx}
                href={el.path}
                onClick={() => setOpenMenu(false)}
                className="block py-2 text-base font-medium text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-white"
              >
                {el.title}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
