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
  ChevronRight,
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
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

// "Amir Shrestha" -> "AS"
function initials(fullName: string): string {
  return fullName.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "?";
}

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
        <div className="flex items-center justify-between py-1.5 sm:py-2 min-h-[64px] sm:min-h-[82px]">
          {/* Logo Section */}
          <Link href="/" className="shrink-0" id="header-logo-link">
            <Image
              src="/logo.jpg"
              alt="Tranquility Spa"
              width={103}
              height={84}
              priority
              className="object-contain mt-[3px] w-[62px] sm:w-[103px] h-auto"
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
              onClick={() => setIsOpen(true)}
              className="p-2 rounded-md text-neutral-600 hover:text-primary hover:bg-neutral-50 transition"
              aria-label="Open menu"
              aria-expanded={isOpen}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </Container>

      {/* Mobile navigation drawer (below xl, where the desktop nav is hidden) */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent
          side="right"
          className="xl:hidden w-[86%] max-w-[360px] data-[side=right]:sm:max-w-[360px] bg-white p-0 gap-0 border-l border-[#ECE5DB] font-sans"
        >
          <div className="h-[76px] px-5 flex items-center border-b border-[#F1EBE0] shrink-0">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Site navigation and your account</SheetDescription>
            <Link href="/" onClick={handleLinkClick}>
              <Image src="/logo.jpg" alt="Tranquility Spa" width={70} height={57} className="object-contain" />
            </Link>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-4">
            {user && (
              <div className="flex items-center gap-3 px-3 pb-4 mb-3 border-b border-[#F1EBE0]">
                <span className="size-11 shrink-0 rounded-full bg-[#01652F] text-white flex items-center justify-center font-semibold text-[14px] sm:text-[15px] uppercase">
                  {initials(user.fullName)}
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-neutral-900 truncate">{user.fullName || 'My Account'}</p>
                  {user.email && <p className="text-[12px] text-neutral-500 truncate">{user.email}</p>}
                </div>
              </div>
            )}

            <nav aria-label="Main" className="flex flex-col gap-0.5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={handleLinkClick}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between h-12 px-4 rounded-xl font-lato text-[13px] tracking-[0.14em] font-bold transition ${
                      isActive ? "bg-[#01652F]/10 text-primary" : "text-neutral-800 hover:bg-[#01652F]/5 hover:text-primary"
                    }`}
                  >
                    {link.name}
                    <ChevronRight className={`w-4 h-4 ${isActive ? "text-primary" : "text-neutral-300"}`} />
                  </Link>
                );
              })}
            </nav>

            {user && (
              <div className="mt-4 pt-4 border-t border-[#F1EBE0] flex flex-col gap-0.5">
                <span className="px-4 pb-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em] text-neutral-400">My Account</span>
                {[
                  { href: "/account/profile", label: "My Profile", icon: UserRound },
                  { href: "/account/bookings", label: "My Bookings", icon: Calendar },
                ].map(({ href, label, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={handleLinkClick}
                    aria-current={pathname === href ? "page" : undefined}
                    className={`flex items-center gap-3 h-12 px-4 rounded-xl text-[14px] transition ${
                      pathname === href ? "bg-[#01652F]/10 text-primary font-semibold" : "text-neutral-700 hover:bg-[#01652F]/5 hover:text-primary"
                    }`}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                    {label}
                  </Link>
                ))}
              </div>
            )}

            {currentLocation && (
              <div className="mt-4 pt-4 border-t border-[#F1EBE0] px-1">
                <span className="px-3 text-[10.5px] font-bold uppercase tracking-[0.16em] text-neutral-400 block mb-2">Your Outlet</span>
                <div className="mx-2 bg-[#01652F]/5 p-3 rounded-xl border border-[#01652F]/15">
                  <p className="text-[13px] font-bold text-primary">{currentLocation.name}</p>
                  {currentLocation.address && <p className="text-[11.5px] text-neutral-500 mt-0.5">{currentLocation.address}</p>}
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-[#F1EBE0] shrink-0">
            {user ? (
              <Button
                variant="unstyled"
                size="auto"
                onClick={() => {
                  logoutUser();
                  handleLinkClick();
                }}
                className="w-full h-12 rounded-xl border border-red-200 bg-red-50 text-red-600 text-[14px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-red-100 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Log Out
              </Button>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/account/login"
                  onClick={handleLinkClick}
                  className="h-12 rounded-xl border border-neutral-300 text-neutral-800 font-lato text-[12.5px] tracking-widest font-bold uppercase flex items-center justify-center hover:bg-neutral-50 transition"
                >
                  Log In
                </Link>
                <Link
                  href="/account/signup"
                  onClick={handleLinkClick}
                  className="h-12 rounded-xl bg-[#01652F] text-white font-lato text-[12.5px] tracking-widest font-bold uppercase flex items-center justify-center hover:bg-[#014e24] transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
