"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Outlet } from '@/types/outlet.types';
import { SiteSettings } from '@/types/cms.types';

import { UserSession } from '@/types/auth.types';
import { useLogout, useSession } from '@/hooks/use-auth';
interface SpaContextProps {
  outlets: Outlet[];
  settings: SiteSettings; // contact details and social links from the CMS
  currentLocation: Outlet | null;
  setCurrentLocation: (loc: Outlet) => void;
  user: UserSession | null; // logged-in CMS customer
  logoutUser: () => void;
}

const SpaContext = createContext<SpaContextProps | undefined>(undefined);

export function SpaProvider({
  children,
  outlets,
  settings,
}: {
  children: React.ReactNode;
  outlets: Outlet[];
  settings: SiteSettings;
}) {
  const [currentLocation, setCurrentLocationState] = useState<Outlet | null>(
    outlets[0] ?? null,
  );
  const { data: user = null } = useSession();
  const { mutate: logout } = useLogout();

  // Load from local storage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLoc = localStorage.getItem("tranquility_loc");
      if (savedLoc) {
        const found = outlets.find((o) => o.id === savedLoc);
        if (found) setCurrentLocationState(found);
      }

    }
  }, [outlets]);

  const setCurrentLocation = (loc: Outlet) => {
    setCurrentLocationState(loc);
    localStorage.setItem("tranquility_loc", loc.id);
  };

  const logoutUser = () => logout();

  return (
    <SpaContext.Provider
      value={{
        outlets,
        settings,
        currentLocation,
        setCurrentLocation,
        user,
        logoutUser,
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
