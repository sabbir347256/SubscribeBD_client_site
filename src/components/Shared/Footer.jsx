import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Mail,
  Phone,
  MapPin,
//   Facebook,
  MessageCircle,
  Send,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-surface border-t border-border text-foreground transition-colors duration-200 pt-16 pb-12">
      <div className="container-width space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#4f46e5] flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5 fill-current" />
              </div>
              <div className="flex items-baseline gap-1 text-2xl font-bold tracking-tight">
                <span>Subscribe</span>
                <span className="text-[#3b82f6] dark:text-[#60a5fa]">BD</span>
              </div>
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-sm">
              বাংলাদেশের সবচেয়ে নির্ভরযোগ্য ডিজিটাল সাবস্ক্রিপশন প্ল্যাটফর্ম।
              ডলার কার্ড ছাড়াই বিকাশ ও নগদে প্রিমিয়াম অ্যাপ কিনুন মুহূর্তেই।
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center text-muted hover:text-foreground transition-colors"
              >
                {/* <Facebook className="w-4 h-4" /> */}
              </a>
              <a
                href="https://whatsapp.com"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center text-muted hover:text-foreground transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center text-muted hover:text-foreground transition-colors"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-base">দ্রুত লিংক</h4>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <Link
                  href="#products"
                  className="hover:text-foreground transition-colors"
                >
                  সব প্রোডাক্ট
                </Link>
              </li>
              <li>
                <Link
                  href="#why-us"
                  className="hover:text-foreground transition-colors"
                >
                  কেন আমরা
                </Link>
              </li>
              <li>
                <Link
                  href="#how-to-buy"
                  className="hover:text-foreground transition-colors"
                >
                  কীভাবে কিনবেন
                </Link>
              </li>
              <li>
                <Link
                  href="#faq"
                  className="hover:text-foreground transition-colors"
                >
                  প্রশ্নোত্তর
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-base">জনপ্রিয় ক্যাটাগরি</h4>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <Link
                  href="#products"
                  className="hover:text-foreground transition-colors"
                >
                  ChatGPT Plus
                </Link>
              </li>
              <li>
                <Link
                  href="#products"
                  className="hover:text-foreground transition-colors"
                >
                  Canva Pro
                </Link>
              </li>
              <li>
                <Link
                  href="#products"
                  className="hover:text-foreground transition-colors"
                >
                  Netflix Premium
                </Link>
              </li>
              <li>
                <Link
                  href="#products"
                  className="hover:text-foreground transition-colors"
                >
                  VPN প্রিমিয়াম
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-base">যোগাযোগ</h4>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+৮৮০ ১২৩৪ ৫৬৭৮৯১</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>support@subscribebd.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>ঢাকা, বাংলাদেশ</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>© ২০২৬ SubscribeBD. সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-foreground transition-colors"
            >
              প্রাইভেসি পলিসি
            </Link>
            <Link
              href="/terms"
              className="hover:text-foreground transition-colors"
            >
              শর্তাবলী
            </Link>
            <Link
              href="/refund"
              className="hover:text-foreground transition-colors"
            >
              রিফান্ড পলিসি
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
