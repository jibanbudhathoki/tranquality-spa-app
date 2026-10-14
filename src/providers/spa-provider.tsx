"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Outlet } from '@/types/outlet.types';

import { Booking } from '@/types/booking.types';
import { UserSession } from '@/types/auth.types';
import { useLogout, useSession } from '@/hooks/use-auth';
interface SpaContextProps {
  outlets: Outlet[];
  currentLocation: Outlet | null;
  setCurrentLocation: (loc: Outlet) => void;
  user: UserSession | null; // logged-in CMS customer
  logoutUser: () => void;
  bookings: Booking[];
  addBooking: (
    booking: Omit<Booking, "id" | "status" | "createdAt">,
  ) => Booking;
  cancelBooking: (id: string) => void;
}

const SpaContext = createContext<SpaContextProps | undefined>(undefined);

export function SpaProvider({ children, outlets }: { children: React.ReactNode; outlets: Outlet[] }) {
  const [currentLocation, setCurrentLocationState] = useState<Outlet | null>(
    outlets[0] ?? null,
  );
  const { data: user = null } = useSession();
  const { mutate: logout } = useLogout();
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Load from local storage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLoc = localStorage.getItem("tranquility_loc");
      if (savedLoc) {
        const found = outlets.find((o) => o.id === savedLoc);
        if (found) setCurrentLocationState(found);
      }

      const savedBookings = localStorage.getItem("tranquility_bookings");
      if (savedBookings) {
        try {
          setBookings(JSON.parse(savedBookings));
        } catch (e) {
          console.error(e);
        }
      } else {
        // Seed with a default booking in history to show beautiful tables
        const demoBooking: Booking = {
          id: "TRQ-44512-B",
          fullName: "Pragya Manandhar",
          email: "pragya.spa@gmail.com",
          phone: "9841234567",
          locationId: "TSK",
          locationName: "Kupondole",
          serviceId: "sig-1",
          serviceTitle: "Rejuvenation Massage 90 Min",
          servicePrice: 6150,
          date: "2026-06-25",
          timeSlot: "11:00 AM - 12:30 PM",
          notes: "Prefer medium pressure massage therapist.",
          status: "Confirmed",
          createdAt: new Date().toISOString(),
        };
        setBookings([demoBooking]);
        localStorage.setItem(
          "tranquility_bookings",
          JSON.stringify([demoBooking]),
        );
      }
    }
  }, [outlets]);

  const setCurrentLocation = (loc: Outlet) => {
    setCurrentLocationState(loc);
    localStorage.setItem("tranquility_loc", loc.id);
  };

  const logoutUser = () => logout();

  const addBooking = (newB: Omit<Booking, "id" | "status" | "createdAt">) => {
    const fresh: Booking = {
      ...newB,
      id: `TRQ-${Math.floor(10000 + Math.random() * 90000)}-B`,
      status: "Confirmed",
      createdAt: new Date().toISOString(),
    };
    const updated = [fresh, ...bookings];
    setBookings(updated);
    localStorage.setItem("tranquility_bookings", JSON.stringify(updated));
    return fresh;
  };

  const cancelBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    localStorage.setItem("tranquility_bookings", JSON.stringify(updated));
  };

  return (
    <SpaContext.Provider
      value={{
        outlets,
        currentLocation,
        setCurrentLocation,
        user,
        logoutUser,
        bookings,
        addBooking,
        cancelBooking,
      }}
    >
      {children}
    </SpaContext.Provider>
  );
}

export function useSpa() {
  const context = useContext(SpaContext);
  if (!context) {
    throw new Error("useSpa must be used within a SpaProvider");
  }
  return context;
}
