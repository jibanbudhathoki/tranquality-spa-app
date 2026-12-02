"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import Link from "next/link";
import Image from "next/image";
import { useSpa } from "@/providers/spa-provider";
import { SiteSettings } from "@/types/cms.types";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/constants/app-links";
import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const SOCIAL_ICONS: Record<SiteSettings['socialLinks'][number]['network'], React.ReactNode> = {
  facebook: <Facebook className="w-5 h-5 fill-current" />,
  instagram: <Instagram className="w-5 h-5" />,
  linkedin: <Linkedin className="w-5 h-5 fill-current" />,
  youtube: <Youtube className="w-6 h-6 fill-current" />,
  tiktok: (
    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.6c.27 0 .53.04.77.12V9.77a5.7 5.7 0 0 0-.77-.05A5.68 5.68 0 1 0 15.54 15.4V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48z" />
    </svg>
  ),
};

export default function Footer() {
  const { settings } = useSpa();
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      // relative + z-10 so page background glows (absolute, z-0) never paint over the footer
      className="relative z-10 bg-white text-neutral-700 pt-10 sm:pt-16 pb-8 border-t border-neutral-200"
    >
      <Container>
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Brand & Badge Column */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            <div className="inline-block">
              <Image
                src="/footerl.png"
                alt="Tranquility Spa"
                width={144}
                height={114}
                className="object-contain"
              />
            </div>

            <p className="font-sans text-[14px] sm:text-[15px] text-neutral-500 font-normal leading-relaxed max-w-[280px]">
              {settings.tagline ??
                "A leading wellness destination offering luxurious spa services across Nepal."}
            </p>

            {/* App Store & Google Play Store Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* App Store Badge */}
              <a
                href={settings.appStoreUrl ?? APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download on the App Store"
                className="flex items-center gap-2.5 bg-white border border-neutral-200 hover:bg-neutral-50 px-3 py-1.5 rounded-lg transition shadow-sm"
              >
                <div className="bg-[#007AFF] text-white w-7 h-7 rounded-[6px] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.24-.77 3.65-.82 1.54-.04 2.76.66 3.49 1.76-2.91 1.6-2.4 5.34.42 6.55-.66 1.83-1.63 3.66-2.64 4.68zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.32 2.39-1.92 4.29-3.74 4.25z" />
                  </svg>
                </div>
                <div className="text-left font-sans">
                  <p className="text-[9px] text-neutral-600 leading-none mb-1 font-medium">
                    Download on the
                  </p>
                  <p className="text-[14px] font-semibold text-neutral-900 leading-none">
                    App Store
                  </p>
                </div>
              </a>

              {/* Google Play Badge */}
              <a
                href={settings.playStoreUrl ?? GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get it on Google Play"
                className="flex items-center gap-2.5 bg-white border border-neutral-200 hover:bg-neutral-50 px-3 py-1.5 rounded-lg transition shadow-sm"
              >
                <svg
                  className="w-7 h-7 shrink-0"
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
                  <p className="text-[9px] text-neutral-600 leading-none mb-1 font-medium">
                    Get it on
                  </p>
                  <p className="text-[14px] font-semibold text-neutral-900 leading-none">
                    Google Play
                  </p>
                </div>
              </a>
            </div>

            {/* Social links from CMS settings */}
            {settings.socialLinks.length > 0 && (
              <div className="flex items-center space-x-5 pt-4">
                {settings.socialLinks.map((social) => (
                  <a
                    key={social.network}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.network}
                    className="text-neutral-500 hover:text-neutral-800 transition-colors duration-200"
                  >
                    {SOCIAL_ICONS[social.network]}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Spacer columns */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-6">
            <span className="text-[15px] sm:text-base text-neutral-600 font-medium block">
              Quick Links
            </span>
            <ul className="space-y-4 text-[15px] font-sans text-neutral-500">
              <li>
                <Link href="/" className="hover:text-primary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-primary transition">
                  Book Now
                </Link>
              </li>
              <li>
                <span className="cursor-not-allowed hover:text-neutral-800">
                  Franchise
                </span>
              </li>
              <li>
                <Link href="/career" className="hover:text-primary transition">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2 space-y-6">
            <span className="text-[15px] sm:text-base text-neutral-600 font-medium block">
              Services
            </span>
            <ul className="space-y-4 text-[15px] font-sans text-neutral-500">
              <li>
                <Link
                  href="/gift-cards"
                  className="hover:text-primary transition"
                >
                  Gift Cards
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/pages/terms-and-conditions" className="hover:text-primary transition">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-6">
            <span className="text-[15px] sm:text-base text-neutral-600 font-medium block">
              Contact Us
            </span>
            <ul className="space-y-5 text-[15px] font-sans text-neutral-500">
              {settings.address && (
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-neutral-500 shrink-0 mt-0.5" />
                  <span className="leading-tight">{settings.address}</span>
                </li>
              )}
              {settings.phone && (
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-neutral-500 shrink-0" />
                  <a
                    href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
                    className="hover:text-primary transition font-sans"
                  >
                    {settings.phone}
                  </a>
                </li>
              )}
              {settings.email && (
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-neutral-500 shrink-0" />
                  <a
                    href={`mailto:${settings.email}`}
                    className="hover:text-primary transition font-sans break-all"
                  >
                    {settings.email}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Legal & Bottom bar */}
        {/* <div className="flex flex-col md:flex-row items-center justify-between pt-8 sm:pt-12 pb-6 text-sm text-neutral-400 font-sans gap-4">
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
            <Button variant="unstyled" size="auto"
              onClick={handleScrollToTop}
              className="hover:text-primary flex items-center gap-1 transition"
            >
              Back to Top ↑
            </Button>
          </div>
        </div> */}
      </Container>
    </footer>
  );
}
