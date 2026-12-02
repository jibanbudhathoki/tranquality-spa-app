'use client';

import React, { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, LocateFixed, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { useSpa } from '@/providers/spa-provider';
import { useCart } from '@/providers/cart-provider';
import { Outlet } from '@/types/outlet.types';
import { Coordinates, REGION_NAMES, coordinatesOf, distanceKm, mapEmbedUrl, regionOf } from '@/lib/outlet-geo';
import { OutletDetails, OutletRow } from '@/components/home/spa-finder/OutletParts';

type LocateState = 'idle' | 'locating' | 'denied';

const ALL = 'All';

const regionRank = (region?: string) => {
  const index = REGION_NAMES.indexOf(region ?? '');
  return index === -1 ? REGION_NAMES.length : index;
};

export default function FindSpaNearMeSection() {
  const router = useRouter();
  const { outlets, currentLocation, setCurrentLocation } = useSpa();
  const { lockedOutlet, lockMessage } = useCart();

  const [query, setQuery] = useState('');
  const [region, setRegion] = useState(ALL);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [userPosition, setUserPosition] = useState<Coordinates | null>(null);
  const [locateState, setLocateState] = useState<LocateState>('idle');
  const [loadedMapSrc, setLoadedMapSrc] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  // Every spa customers can visit (internal branches like head office are left out); unknown areas sort last
  const spas = useMemo(
    () =>
      outlets
        .filter((outlet) => outlet.customerViewable)
        .map((outlet) => ({ outlet, region: regionOf(outlet) }))
        .sort(
          (a, b) =>
            regionRank(a.region) - regionRank(b.region) ||
            a.outlet.name.localeCompare(b.outlet.name),
        ),
    [outlets],
  );

  const distanceTo = (outlet: Outlet) => {
    const coordinates = coordinatesOf(outlet);
    return userPosition && coordinates ? distanceKm(userPosition, coordinates) : undefined;
  };

  const regions = REGION_NAMES.filter((name) => spas.some((spa) => spa.region === name));
  const search = query.trim().toLowerCase();
  const visible = spas
    .filter(({ outlet, region: spaRegion }) => {
      if (region !== ALL && spaRegion !== region) return false;
      if (!search) return true;
      return [outlet.name, outlet.fullName, outlet.venue, outlet.address, spaRegion].some((text) =>
        text?.toLowerCase().includes(search),
      );
    })
    .map((spa) => ({ ...spa, distance: distanceTo(spa.outlet) }))
    // Nearest first; spas without a known location go after the ones with one
    .sort((a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity));

  // Explicit pick, else the visitor's current branch, else the first spa
  const selected =
    spas.find((spa) => spa.outlet.id === selectedId) ??
    spas.find((spa) => spa.outlet.id === currentLocation?.id) ??
    spas[0];

  if (!selected) return null; // outlets API unavailable

  const selectedOutlet = selected.outlet;
  const mapSrc = mapEmbedUrl(selectedOutlet);
  const bookDisabledReason =
    lockedOutlet && lockedOutlet.id !== selectedOutlet.id ? (lockMessage ?? undefined) : undefined;

  const handleSelect = (outlet: Outlet) => {
    setSelectedId(outlet.id);
    // On phones the map sits above the list, so bring it into view
    if (!window.matchMedia('(min-width: 1024px)').matches) {
      mapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBook = () => {
    setCurrentLocation(selectedOutlet);
    router.push('/booking');
  };

  const handleLocate = () => {
    if (!('geolocation' in navigator)) {
      setLocateState('denied');
      return;
    }
    setLocateState('locating');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const position = { lat: coords.latitude, lng: coords.longitude };
        setUserPosition(position);
        setLocateState('idle');
        setRegion(ALL);
        setQuery('');
        let nearest: { id: string; km: number } | null = null;
        for (const { outlet } of spas) {
          const coordinates = coordinatesOf(outlet);
          const km = coordinates ? distanceKm(position, coordinates) : Infinity;
          if (!nearest || km < nearest.km) nearest = { id: outlet.id, km };
        }
        if (nearest) setSelectedId(nearest.id);
      },
      () => setLocateState('denied'),
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 5 * 60 * 1000 },
    );
  };

  const clearFilters = () => {
    setQuery('');
    setRegion(ALL);
  };

  return (
    <section className="py-12 sm:py-20 bg-white" id="near-me-section">
      <Container>
        <div className="text-center space-y-4 max-w-4xl mx-auto mb-8 sm:mb-12">
          <span className="text-sm font-sans font-normal text-neutral-800 tracking-wide block">
            40+ Spa Outlets across Nepal
          </span>
          <h2 className="font-sans font-normal text-[24px] sm:text-[38px] text-neutral-900 tracking-tight">
            Find A Spa Near Me
          </h2>
          <p className="text-[#718096] font-sans font-light text-sm sm:text-[16px] leading-relaxed max-w-3xl mx-auto">
            We have a strong nationwide presence, with outlets in five-star hotels, malls, high-end streets, and other prime locations.
            <br className="hidden sm:block" /> Find your nearest wellness escape today!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Map, with the selected spa's card below it (not over it, so the map stays usable) */}
          <div ref={mapRef} className="lg:col-span-7 lg:order-2 flex flex-col gap-4 lg:h-[640px] scroll-mt-36">
            <div className="relative h-[340px] sm:h-[420px] lg:h-auto lg:flex-1 lg:min-h-[320px] rounded-[24px] overflow-hidden bg-[#E9E5DC] border border-[#ECE5DB] shadow-[0_12px_40px_rgba(224,218,206,0.45)]">
              <iframe
                key={mapSrc}
                src={mapSrc}
                title={`Map of Tranquility Spa ${selectedOutlet.name}`}
                className="absolute inset-0 size-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setLoadedMapSrc(mapSrc)}
              />
              {loadedMapSrc !== mapSrc && (
                <div className="absolute inset-0 flex items-center justify-center bg-[#E9E5DC] animate-pulse" aria-hidden="true">
                  <Loader2 className="w-6 h-6 animate-spin text-[#01652F]/60" />
                </div>
              )}
            </div>
            <div className="shrink-0">
              <OutletDetails
                outlet={selectedOutlet}
                region={selected.region}
                distance={distanceTo(selectedOutlet)}
                isCurrent={selectedOutlet.id === currentLocation?.id}
                bookDisabledReason={bookDisabledReason}
                onBook={handleBook}
              />
            </div>
          </div>

          {/* Search, area filter and list */}
          <div className="lg:col-span-5 lg:order-1 bg-[#F7F5F0] rounded-[24px] border border-[#ECE5DB] p-4 sm:p-5 flex flex-col lg:h-[640px]">
            <div className="flex gap-2.5">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by area or hotel"
                  aria-label="Search spas by area or hotel"
                  className="w-full h-12 bg-white border border-[#E2DCD2] rounded-xl pl-11 pr-10 text-[14px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652F]/50 focus:ring-2 focus:ring-[#01652F]/10 transition [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <Button
                    variant="unstyled"
                    size="auto"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 size-6 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
              <Button
                variant="unstyled"
                size="auto"
                onClick={handleLocate}
                disabled={locateState === 'locating'}
                className={`h-12 px-4 rounded-xl border text-[14px] font-semibold gap-2 cursor-pointer transition ${
                  userPosition
                    ? 'bg-[#01652F] border-[#01652F] text-white'
                    : 'bg-white border-[#E2DCD2] text-[#01652F] hover:border-[#01652F]/40'
                }`}
              >
                {locateState === 'locating' ? <Loader2 className="w-4 h-4 animate-spin" /> : <LocateFixed className="w-4 h-4" />}
                <span className="hidden sm:inline">Near me</span>
                <span className="sr-only sm:hidden">Find spas near me</span>
              </Button>
            </div>

            {regions.length > 1 && (
              <div
                className="-mx-4 px-4 sm:-mx-5 sm:px-5 mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                role="group"
                aria-label="Filter by area"
              >
                {[ALL, ...regions].map((name) => {
                  const isActive = region === name;
                  const count = name === ALL ? spas.length : spas.filter((spa) => spa.region === name).length;
                  return (
                    <Button
                      key={name}
                      variant="unstyled"
                      size="auto"
                      onClick={() => setRegion(name)}
                      aria-pressed={isActive}
                      className={`shrink-0 h-9 px-4 rounded-full text-[13px] font-medium gap-1.5 border cursor-pointer transition ${
                        isActive
                          ? 'bg-neutral-900 border-neutral-900 text-white'
                          : 'bg-white border-[#E0D9CD] text-[#555a55] hover:border-neutral-400'
                      }`}
                    >
                      {name}
                      <span className={isActive ? 'text-white/60' : 'text-neutral-400'}>{count}</span>
                    </Button>
                  );
                })}
              </div>
            )}

            <p className="mt-4 mb-2 px-1 text-[12px] text-neutral-500" aria-live="polite">
              {locateState === 'denied'
                ? 'We couldn’t get your location. Search by area or hotel instead.'
                : `${visible.length} ${visible.length === 1 ? 'spa' : 'spas'}${userPosition ? ', nearest first' : ''}`}
            </p>

            <div className="flex-1 min-h-0 max-h-[440px] lg:max-h-none overflow-y-auto -mx-1 px-1 space-y-1.5 [scrollbar-width:thin]">
              {visible.length > 0 ? (
                visible.map(({ outlet, region: spaRegion, distance }) => (
                  <OutletRow
                    key={outlet.id}
                    outlet={outlet}
                    region={spaRegion}
                    distance={distance}
                    isSelected={outlet.id === selectedOutlet.id}
                    isCurrent={outlet.id === currentLocation?.id}
                    onSelect={() => handleSelect(outlet)}
                  />
                ))
              ) : (
                <div className="text-center py-8 sm:py-12 px-4">
                  <p className="text-[14px] text-neutral-500">No spas match “{query.trim() || region}”.</p>
                  <Button
                    variant="unstyled"
                    size="auto"
                    onClick={clearFilters}
                    className="mt-2 text-[13px] font-bold text-[#01652F] underline cursor-pointer"
                  >
                    Show all spas
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
