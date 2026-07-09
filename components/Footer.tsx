"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="bg-white text-neutral-700 p-6 border-t border-neutral-100"
    >
      <Container>
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Badge Column (5 columns broad) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-block mt-[28px] ml-[66px]">
              {/* Aligned left to match the mockup's brand layout */}
              <Image
                src="/footerl.png"
                alt="Tranquility Spa"
                width={144}
                height={114}
                className="object-contain"
              />
            </div>

            <p className="font-sans text-sm text-neutral-500 font-normal leading-relaxed max-w-sm">
              A leading wellness destination offering luxurious spa services
              across Nepal.
            </p>

            {/* App Store & Google Play Store Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* App Store Badge */}
              <a
                href="#"
                className="flex items-center gap-2.5 bg-black hover:bg-neutral-900 text-white px-3.5 py-1.5 rounded-lg transition shadow-sm"
                onClick={(e) => e.preventDefault()}
              >
                <svg
                  className="w-5 h-5 text-white fill-current shrink-0"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.19.67-2.91 1.49-.63.72-1.18 1.87-1.03 2.98 1.1.09 2.22-.59 2.95-1.41z" />
                </svg>
                <div className="text-left font-sans">
                  <p className="text-[7px] uppercase tracking-wider text-neutral-400 font-bold leading-none">
                    Download on the
                  </p>
                  <p className="text-xs font-bold text-white font-lato mt-0.5 leading-none">
                    App Store
                  </p>
                </div>
              </a>

              {/* Google Play Badge */}
              <a
                href="#"
                className="flex items-center gap-2.5 bg-black hover:bg-neutral-900 text-white px-3.5 py-1.5 rounded-lg transition shadow-sm"
                onClick={(e) => e.preventDefault()}
              >
                <svg
                  className="w-5 h-5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.25 3.125C3.0625 3.25 3 3.4375 3 3.6875V20.3125C3 20.5625 3.0625 20.75 3.25 20.875L12.375 12L3.25 3.125Z"
                    fill="#00F0FF"
                  />
                  <path
                    d="M15.5625 8.8125L12.375 12L15.5625 15.1875L20.125 12.5625C20.875 12.125 20.875 11.8125 20.125 11.375L15.5625 8.8125Z"
                    fill="#FFC107"
                  />
                  <path
                    d="M3.25 3.125L12.375 12L15.5625 8.8125L5.625 3.1875C4.8125 2.75 4 2.75 3.25 3.125Z"
                    fill="#4CAF50"
                  />
                  <path
                    d="M3.25 20.875C4 21.25 4.8125 21.25 5.625 20.8125L15.5625 15.1875L12.375 12L3.25 20.875Z"
                    fill="#F44336"
                  />
                </svg>
                <div className="text-left font-sans">
                  <p className="text-[7px] uppercase tracking-wider text-neutral-400 font-bold leading-none">
                    Get it on
                  </p>
                  <p className="text-xs font-bold text-white font-lato mt-0.5 leading-none">
                    Google Play
                  </p>
                </div>
              </a>
            </div>

            {/* Social Icons matching mockup layout */}
            <div className="flex items-center space-x-4 pt-3">
              {[
                {
                  icon: <Facebook className="w-4 h-4" />,
                  href: "https://facebook.com",
                },
                {
                  icon: <Instagram className="w-4 h-4" />,
                  href: "https://instagram.com",
                },
                {
                  icon: <Linkedin className="w-4 h-4" />,
                  href: "https://linkedin.com",
                },
                {
                  icon: <Youtube className="w-4 h-4" />,
                  href: "https://youtube.com",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-8 h-8 rounded-full border border-neutral-200 hover:border-primary hover:bg-primary/5 text-neutral-500 hover:text-primary flex items-center justify-center transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Spacer columns */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Quick Links Column (2 columns broad) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-sm tracking-wider text-neutral-500 font-bold uppercase block">
              Quick Links
            </span>
            <ul className="space-y-3 text-sm font-sans text-neutral-600">
              <li>
                <Link
                  href="/"
                  className="hover:text-primary hover:underline transition"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/booking"
                  className="hover:text-primary hover:underline transition"
                >
                  Book Now
                </Link>
              </li>
              <li>
                <span className="cursor-not-allowed opacity-60 hover:text-neutral-800">
                  Franchise
                </span>
              </li>
              <li>
                <Link
                  href="/career"
                  className="hover:text-primary hover:underline transition"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column (2 columns broad) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-sm tracking-wider text-neutral-500 font-bold uppercase block">
              Services
            </span>
            <ul className="space-y-3 text-sm font-sans text-neutral-600">
              <li>
                <Link
                  href="/gift-cards"
                  className="hover:text-primary hover:underline transition"
                >
                  Gift Cards
                </Link>
              </li>
              <li>
                <Link
                  href="/insight"
                  className="hover:text-primary hover:underline transition"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <span className="opacity-60 cursor-not-allowed hover:text-neutral-800">
                  Terms and Conditions
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Column (2 columns broad) */}
          <div className="lg:col-span-2 space-y-4">
            <span className="text-sm tracking-wider text-neutral-500 font-bold uppercase block">
              Contact Us
            </span>
            <ul className="space-y-4 text-sm font-sans text-neutral-600">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
                <span className="leading-tight">Kathmandu 44600, Nepal</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-neutral-500 shrink-0" />
                <a
                  href="tel:988776654433"
                  className="hover:text-primary hover:underline font-mono"
                >
                  988776654433
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-neutral-500 shrink-0" />
                <a
                  href="mailto:info@tranquilityspa.com.np"
                  className="hover:text-primary hover:underline font-sans"
                >
                  info@tranquility spa
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-xs text-neutral-400 font-sans gap-4">
          <p>
            © {currentYear} Tranquility Spa. All Rights Reserved. "Balancing
            Body, Mind and Spirit".
          </p>
          <div className="flex items-center gap-4">
            <span className="opacity-60 cursor-not-allowed hover:text-neutral-600">
              Privacy Policy
            </span>
            <span>•</span>
            <span className="opacity-60 cursor-not-allowed hover:text-neutral-600">
              Terms of Use
            </span>
            <span>•</span>
            <button
              onClick={handleScrollToTop}
              className="hover:text-primary flex items-center gap-1 transition"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
