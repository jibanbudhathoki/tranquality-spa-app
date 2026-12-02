"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import Link from "next/link";
import { Loader2, MapPin } from "lucide-react";
import { useSpa } from "@/providers/spa-provider";
import { Service } from "@/types/service.types";
import { Container } from "@/components/ui/Container";
import { useBranchServices } from "@/hooks/use-services";
import { Skeleton } from "@/components/ui/skeleton";

const SIGNATURE_SERVICE_COUNT = 3;

interface SignatureServicesSectionProps {
  initialServices: { branchId?: string; services: Service[] }; // server-rendered list for the default branch
  onOpenLocationModal: () => void;
}

export default function SignatureServicesSection({
  initialServices,
  onOpenLocationModal,
}: SignatureServicesSectionProps) {
  const { currentLocation } = useSpa();
  // Services offered at the selected location; the first few with images are the signature ones
  const { data: branchServices = [], isPending } = useBranchServices(currentLocation?.id, initialServices);
  const services = branchServices.filter((service) => service.image).slice(0, SIGNATURE_SERVICE_COUNT);

  return (
    <section className="py-12 sm:py-20 bg-[#ECEEEF]" id="signature-services">
      <Container>
        {/* Heading area */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-8 sm:mb-14">
          <h2 className="font-lato font-medium text-[24px] sm:text-[34px] text-neutral-900 leading-[100%] tracking-[0%]">
            Our Signature Services
          </h2>
          <p className="text-[#7F7F7F] font-lato font-normal text-[16px] sm:text-[18px] leading-[100%] tracking-[0%] text-center max-w-[733px] mx-auto">
            Discover our curated collection of premium spa treatments, each
            designed to provide you with an unparalleled wellness experience.
            From therapeutic massages to rejuvenating facials, we offer
            personalized care that nurtures your mind, body, and soul.
          </p>

          {/* Location Selector Badge */}
          <div className="mt-8">
            <div className="inline-flex items-center justify-between gap-6 bg-white pl-6 pr-3 py-3 rounded-[20px] border border-neutral-200/50 shadow-[0_8px_30px_rgba(0,0,0,0.02)] w-full max-w-lg mx-auto">
              <div className="flex items-center gap-2.5 text-neutral-850 font-medium text-sm">
                {isPending ? (
                  <Loader2 className="w-4 h-4 text-[#01652F] shrink-0 animate-spin" />
                ) : (
                  <MapPin className="w-4 h-4 text-[#1A1A1A] shrink-0" />
                )}
                <span className="font-lato font-normal text-neutral-800 tracking-wide text-left">
                  {currentLocation?.name ?? "Select a location"}
                </span>
              </div>
              <Button
                variant="unstyled"
                size="auto"
                id="change-location-signature-trigger"
                onClick={onOpenLocationModal}
                className="text-xs font-semibold text-neutral-800 border border-neutral-200/60 px-4 py-2.5 rounded-[12px] bg-white hover:bg-neutral-50 transition cursor-pointer shrink-0 shadow-sm"
              >
                Change location
              </Button>
            </div>
          </div>
        </div>

        {/* Grid of Signature Services */}
        <div
          aria-busy={isPending}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 sm:gap-y-10 max-w-[1080px] mx-auto"
        >
          {isPending && Array.from({ length: SIGNATURE_SERVICE_COUNT }, (_, i) => <SignatureCardSkeleton key={i} />)}
          {!isPending && services.length === 0 && (
            <p className="col-span-full text-center text-[#7F7F7F] font-lato text-[15px] sm:text-[16px] py-6 sm:py-10">
              No services are available at {currentLocation?.name ?? "this location"} yet. Try another location.
            </p>
          )}
          {!isPending && services.map((service) => {
            const durations = service.options.map((option) => option.duration).filter((duration) => duration > 0);
            const fromPrice = Math.min(...service.options.map((option) => option.price));

            return (
              <div
                key={service.id}
                id={`signature-service-card-${service.id}`}
                className="flex flex-col group rounded-[14px] overflow-hidden"
              >
                {/* Image portion — only the top part is visible above the overlapping card */}
                <div className="relative w-full h-[300px] sm:h-[340px] rounded-t-[14px] overflow-hidden bg-neutral-200">
                  <Image
                    src={service.image!}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-neutral-900/10 pointer-events-none" />
                </div>

                {/* Overlapping white card — pulls up over the image */}
                <div className="relative mx-3 -mt-[80px] rounded-[14px] bg-white/60 backdrop-blur-[6px] border border-white/50 shadow-[0_10px_40px_rgba(0,0,0,0.06)] z-10 flex flex-col items-center text-center pt-7 pb-8 px-6">
                  {/* Service title — large dark gray */}
                  <h3 className="font-lato font-normal text-[#4A4A4A] text-[18px] sm:text-[26px] tracking-tight leading-snug">
                    {service.title}
                  </h3>

                  {/* Durations and starting price — lighter gray */}
                  <p className="text-[#B0B5BC] font-lato font-medium text-[16px] sm:text-[18px] leading-[28px] tracking-[0%] text-center max-w-[280px] mx-auto mt-4 mb-7 min-h-[44px]">
                    {durations.length > 0 && <>{durations.join(" / ")} mins<br /></>}
                    From Rs {fromPrice}
                  </p>

                  {/* Add to cart — opens slot selection; the cart needs a branch, date and time */}
                  <Link
                    id={`book-service-${service.id}`}
                    href={`/booking/${service.options[0].id}`}
                    className="w-full max-w-[230px] bg-[#01652F] hover:bg-[#014E24] text-white text-[16px] font-medium font-lato py-4 rounded-[14px] text-center transition duration-200 shadow-sm block"
                  >
                    Add to Cart
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

// Same footprint as a signature card, shown while the location's services load
function SignatureCardSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col rounded-[14px] overflow-hidden">
      <Skeleton className="w-full h-[300px] sm:h-[340px] rounded-t-[14px] rounded-b-none bg-neutral-200" />
      <div className="relative mx-3 -mt-[80px] rounded-[14px] bg-white/80 border border-white/50 shadow-[0_10px_40px_rgba(0,0,0,0.06)] z-10 flex flex-col items-center pt-7 pb-8 px-6 gap-4">
        <Skeleton className="h-7 w-40 bg-neutral-200/80" />
        <Skeleton className="h-5 w-32 bg-neutral-100" />
        <Skeleton className="h-5 w-24 bg-neutral-100" />
        <Skeleton className="h-[56px] w-full max-w-[230px] rounded-[14px] bg-neutral-200/70 mt-3" />
      </div>
    </div>
  );
}
