"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useSpa } from '@/providers/spa-provider';
import { useCart } from '@/providers/cart-provider';
import {
  Menu,
  X,
  User,
  LogOut,
  ChevronDown,
  Calendar,
  Award,
  Gift,
  UserRound,
  ShoppingBag,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Container } from "@/components/ui/Container";

export default function Header() {
  const pathname = usePathname();
  const { user, logoutUser, currentLocation } = useSpa();
  const { itemCount, openCart } = useCart();

  const cartButton = user && (
    <Button variant="unstyled" size="auto"
      onClick={openCart}
      aria-label={`Open cart (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`}
      className="relative p-1.5 rounded-full text-[#1A1A1A] hover:text-primary hover:bg-neutral-50 transition"
    >
      <ShoppingBag className="size-5" />
      {itemCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#01652F] text-white text-[10px] font-bold leading-[17px] text-center">
          {itemCount}
        </span>
      )}
    </Button>
  );
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "MEMBERSHIP", href: "/membership" },
    { name: "BOOKING", href: "/booking" },
    { name: "GIFT CARDS", href: "/gift-cards" },
    { name: "CONTACT", href: "/contact" },
    { name: "INSIGHT", href: "/insight" },
    { name: "CAREER", href: "/career" },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
    setShowProfileMenu(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${"bg-white border-b border-neutral-100"}`}
    >
      <Container>
        <div className="flex items-center justify-between py-2 min-h-[82px]">
          {/* Logo Section */}
          <Link href="/" className="shrink-0" id="header-logo-link">
            <Image
              src="/logo.jpg"
              alt="Tranquility Spa"
              width={103}
              height={84}
              className="object-contain mt-[3px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-6">
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  id={`nav-link-${link.name.toLowerCase().replace(" ", "-")}`}
                  href={link.href}
                  className={`font-lato text-xs tracking-widest font-semibold uppercase transition-all duration-200 hover:text-primary relative py-1 ${
                    isActive
                      ? "text-primary border-b-2 border-primary"
                      : "text-[#1A1A1A]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {cartButton}

            {/* Account Link/Toggle matching the ACCOUNT design in the Mockup */}
            {user ? (
              <div className="relative">
                <Button variant="unstyled" size="auto"
                  id="user-profile-menu-trigger"
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="font-lato text-xs tracking-widest font-semibold uppercase transition-all duration-200 hover:text-primary flex items-center gap-1 text-[#1A1A1A]"
                >
                  <span>ACCOUNT</span>
                  <ChevronDown className="w-3 h-3 text-neutral-400" />
                </Button>

                <AnimatePresence>
                  {showProfileMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-3 w-64 bg-white rounded-lg shadow-xl border border-neutral-100 overflow-hidden py-1 z-50 text-left"
                    >
                      <div className="px-4 py-3 border-b border-neutral-50 bg-neutral-50/50">
                        <p className="text-xs font-bold text-neutral-800">
                          {user.fullName}
                        </p>
                        <p className="text-[10px] text-neutral-500 font-mono mt-0.5 truncate">
                          {user.email}
                        </p>
                      </div>

                      <div className="p-1 space-y-0.5">
                        <Link
                          href="/account/profile"
                          onClick={handleLinkClick}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-neutral-700 hover:bg-[#01652F]/5 hover:text-primary rounded"
                        >
                          <UserRound className="w-4 h-4 text-neutral-400" />
                          <span>My Profile</span>
                        </Link>
                        <Link
                          href="/account/bookings"
                          onClick={handleLinkClick}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-neutral-700 hover:bg-[#01652F]/5 hover:text-primary rounded"
                        >
                          <Calendar className="w-4 h-4 text-neutral-400" />
                          <span>My Bookings</span>
                        </Link>
                        <Link
                          href="/membership"
                          onClick={handleLinkClick}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-neutral-700 hover:bg-[#01652F]/5 hover:text-primary rounded"
                        >
                          <Award className="w-4 h-4 text-neutral-400" />
                          <span>My Memberships</span>
                        </Link>
                        <Link
                          href="/gift-cards"
                          onClick={handleLinkClick}
                          className="flex items-center gap-2 px-3 py-2 text-xs text-neutral-700 hover:bg-[#01652F]/5 hover:text-primary rounded"
                        >
                          <Gift className="w-4 h-4 text-neutral-400" />
                          <span>Gift Wellness Cards</span>
                        </Link>
                      </div>

                      <div className="border-t border-neutral-100 p-1 mt-1">
                        <Button variant="unstyled" size="auto"
                          id="header-logout-btn"
                          onClick={() => {
                            logoutUser();
                            handleLinkClick();
                          }}
                          className="flex w-full items-center gap-2 px-3 py-2 text-xs text-red-600 hover:bg-red-50 rounded text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Logout Account</span>
                        </Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                id="header-login-btn"
                href="/account/login"
                className="font-lato text-xs tracking-widest font-semibold uppercase text-[#1A1A1A] hover:text-primary transition"
              >
                ACCOUNT
              </Link>
            )}
          </nav>

          {/* Mobile hamburger menu button */}
          <div className="flex xl:hidden items-center gap-3">
            {/* Display location on mobile with a small dot */}
            {currentLocation && (
              <div className="bg-[#01652F]/5 px-2 py-1 rounded text-[9px] uppercase font-bold text-primary truncate max-w-[120px]">
                {currentLocation.name} Outlet
              </div>
            )}

            {cartButton}

            <Button variant="unstyled" size="auto"
              id="mobile-menu-trigger"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-neutral-600 hover:text-primary hover:bg-neutral-50 transition"
              aria-label="Toggle Menu"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </Button>
          </div>
        </div>
      </Container>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white border-t border-neutral-100 shadow-inner overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              <div className="space-y-1.5 flex flex-col">
                {navLinks.map((link) => {
                  const isActive =
                    pathname === link.href ||
                    (link.href !== "/" && pathname?.startsWith(link.href));
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={handleLinkClick}
                      className={`block px-3 py-2 rounded-md font-lato text-sm tracking-widest font-bold ${
                        isActive
                          ? "bg-[#01652F]/10 text-primary"
                          : "text-neutral-700 hover:bg-[#01652F]/5 hover:text-primary"
                      }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>

              {currentLocation && (
                <div className="border-t border-neutral-100 pt-4">
                  <span className="text-[10px] tracking-wider text-neutral-400 font-bold uppercase block px-3 mb-2">
                    Active Sanctuary Location
                  </span>
                  <div className="mx-3 bg-[#01652F]/5 p-3 rounded-lg border border-[#01652F]/15">
                    <p className="text-xs font-bold text-primary uppercase">
                      {currentLocation.name}
                    </p>
                    {currentLocation.address && (
                      <p className="text-[10px] text-neutral-500 mt-1">
                        {currentLocation.address}
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="border-t border-neutral-100 pt-4 flex flex-col gap-2">
                {user ? (
                  <div className="space-y-3 px-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center justify-center font-bold text-sm uppercase">
                        {user.fullName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-neutral-800">
                          {user.fullName}
                        </p>
                        <p className="text-[10px] text-neutral-500 font-mono mt-0.5">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold tracking-wider">
                      <Link
                        href="/account/profile"
                        onClick={handleLinkClick}
                        className="bg-neutral-50 hover:bg-[#01652F]/5 text-neutral-700 border border-neutral-200 p-2 rounded flex items-center justify-center gap-1"
                      >
                        Profile
                      </Link>
                      <Link
                        href="/account/bookings"
                        onClick={handleLinkClick}
                        className="bg-neutral-50 hover:bg-[#01652F]/5 text-neutral-700 border border-neutral-200 p-2 rounded flex items-center justify-center gap-1"
                      >
                        Bookings
                      </Link>
                      <Button variant="unstyled" size="auto"
                        onClick={() => {
                          logoutUser();
                          handleLinkClick();
                        }}
                        className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 p-2 rounded inline-flex items-center justify-center gap-1"
                      >
                        Logout
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 px-3">
                    <Link
                      href="/account/login"
                      onClick={handleLinkClick}
                      className="text-center font-lato text-xs tracking-widest font-bold uppercase border border-neutral-300 text-neutral-700 rounded py-2.5 hover:bg-neutral-50"
                    >
                      LOGIN
                    </Link>
                    <Link
                      href="/account/signup"
                      onClick={handleLinkClick}
                      className="text-center font-lato text-xs tracking-widest font-bold uppercase bg-primary text-white rounded py-2.5 hover:bg-primary-hover"
                    >
                      SIGNUP
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
