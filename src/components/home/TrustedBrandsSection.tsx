import React from "react";
import Image from "next/image";
import { BRAND_LOGOS } from '@/data/spa.data';
import { Container } from "@/components/ui/Container";

export default function TrustedBrandsSection() {
  return (
    <section className="py-20 bg-white" id="brands-section">
      <Container className="sm:px-[72px] text-center flex flex-col items-center">
        <div className="space-y-4 mb-12">
          <h2 className="font-sans font-normal text-slate-700 text-[28px] sm:text-[35px] tracking-tight leading-tight">
            Trusted by leading brands
          </h2>
          <p className="font-sans font-light text-slate-500 text-[14px] sm:text-[16px] leading-relaxed">
            Present across the country's leading hotels and exclusive
            destinations.
          </p>
        </div>

        {/* Flex row representing logos of Nepalese 5-Star partners */}
        <div className="flex justify-between items-center w-full max-w-[1296px] h-[85px] mx-auto opacity-100">
          {BRAND_LOGOS.map((brand, idx) => (
            <div
              key={idx}
              className="flex justify-center items-center opacity-100 hover:opacity-80 transition duration-300"
            >
              <Image
                src={brand.imageUrl}
                alt={brand.name}
                width={99}
                height={34}
                className="object-contain w-auto h-[50px]"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
