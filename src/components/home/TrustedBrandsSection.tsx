import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Partner } from "@/types/cms.types";

// Partner hotels and brands from the CMS
export default function TrustedBrandsSection({ partners }: { partners: Partner[] }) {
  const withLogos = partners.filter((partner) => partner.image);
  if (withLogos.length === 0) return null;

  return (
    <section className="py-12 sm:py-20 bg-white" id="brands-section">
      <Container className="sm:px-[72px] text-center flex flex-col items-center">
        <div className="space-y-4 mb-8 sm:mb-12">
          <h2 className="font-sans font-normal text-slate-700 text-[22px] sm:text-[35px] tracking-tight leading-tight">
            Trusted by leading brands
          </h2>
          <p className="font-sans font-light text-slate-500 text-[14px] sm:text-[16px] leading-relaxed">
            Present across the country&apos;s leading hotels and exclusive
            destinations.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-x-8 sm:gap-x-12 gap-y-8 w-full max-w-[1296px] mx-auto">
          {withLogos.map((partner) => (
            <div
              key={partner.id}
              className="flex justify-center items-center h-[60px] hover:opacity-80 transition duration-300"
              title={partner.title}
            >
              <Image
                src={partner.image!}
                alt={partner.title}
                width={140}
                height={60}
                className="object-contain w-auto h-[56px] max-w-[150px]"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
