'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { SpaLocation, SPA_OUTLETS, SpaService } from './spa-data';

export interface Booking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  locationId: string;
  locationName: string;
  serviceId: string;
  serviceTitle: string;
  servicePrice: number;
  date: string;
  timeSlot: string;
  notes?: string;
  status: 'Confirmed' | 'Completed' | 'Pending';
  createdAt: string;
}

export interface UserSession {
  fullName: string;
  email: string;
  phone: string;
  memberId?: string;
  membershipType?: string;
  membershipExpiry?: string;
}

interface SpaContextProps {
  currentLocation: SpaLocation;
  setCurrentLocation: (loc: SpaLocation) => void;
  user: UserSession | null;
  loginUser: (session: UserSession) => void;
  logoutUser: () => void;
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'status' | 'createdAt'>) => Booking;
  cancelBooking: (id: string) => void;
}

const SpaContext = createContext<SpaContextProps | undefined>(undefined);

export function SpaProvider({ children }: { children: React.ReactNode }) {
  const [currentLocation, setCurrentLocationState] = useState<SpaLocation>(SPA_OUTLETS[0]);
  const [user, setUser] = useState<UserSession | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Load from local storage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedLoc = localStorage.getItem('tranquility_loc');
      if (savedLoc) {
        const found = SPA_OUTLETS.find(o => o.id === savedLoc);
        if (found) setCurrentLocationState(found);
      }

      const savedUser = localStorage.getItem('tranquility_user');
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (e) {
          console.error(e);
        }
      } else {
        // Seed a default demo user so the platform looks rich and functional automatically
        const demoUser: UserSession = {
          fullName: 'Pragya Manandhar',
          email: 'pragya.spa@gmail.com',
          phone: '9841234567',
          memberId: 'TS-99812-PV',
          membershipType: 'Tranquility Premium',
          membershipExpiry: '2027-03-15'
        };
        setUser(demoUser);
        localStorage.setItem('tranquility_user', JSON.stringify(demoUser));
      }

      const savedBookings = localStorage.getItem('tranquility_bookings');
      if (savedBookings) {
        try {
          setBookings(JSON.parse(savedBookings));
        } catch (e) {
          console.error(e);
        }
      } else {
        // Seed with a default booking in history to show beautiful tables
        const demoBooking: Booking = {
          id: 'TRQ-44512-B',
          fullName: 'Pragya Manandhar',
          email: 'pragya.spa@gmail.com',
          phone: '9841234567',
          locationId: 'soaltee',
          locationName: 'Tranquility Spa - The Soaltee Hotel',
          serviceId: 'sig-1',
          serviceTitle: 'Rejuvenation Massage 90 Min',
          servicePrice: 6150,
          date: '2026-06-25',
          timeSlot: '11:00 AM - 12:30 PM',
          notes: 'Prefer medium pressure massage therapist.',
          status: 'Confirmed',
          createdAt: new Date().toISOString()
        };
        setBookings([demoBooking]);
        localStorage.setItem('tranquility_bookings', JSON.stringify([demoBooking]));
      }
    }
  }, []);

  const setCurrentLocation = (loc: SpaLocation) => {
    setCurrentLocationState(loc);
    localStorage.setItem('tranquility_loc', loc.id);
  };

  const loginUser = (session: UserSession) => {
    setUser(session);
    localStorage.setItem('tranquility_user', JSON.stringify(session));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('tranquility_user');
  };

  const addBooking = (newB: Omit<Booking, 'id' | 'status' | 'createdAt'>) => {
    const fresh: Booking = {
      ...newB,
      id: `TRQ-${Math.floor(10000 + Math.random() * 90000)}-B`,
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };
    const updated = [fresh, ...bookings];
    setBookings(updated);
    localStorage.setItem('tranquility_bookings', JSON.stringify(updated));
    return fresh;
  };

  const cancelBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    setBookings(updated);
    localStorage.setItem('tranquility_bookings', JSON.stringify(updated));
  };

  return (
    <SpaContext.Provider value={{
      currentLocation,
      setCurrentLocation,
      user,
      loginUser,
      logoutUser,
      bookings,
      addBooking,
      cancelBooking
    }}>
      {children}
    </SpaContext.Provider>
  );
}

export function useSpa() {
  const context = useContext(SpaContext);
  if (!context) {
    throw new Error('useSpa must be used within a SpaProvider');
  }
  return context;
}
