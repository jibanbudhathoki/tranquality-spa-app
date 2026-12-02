import React from 'react';
import { Phone } from 'lucide-react';
import { Container } from "@/components/ui/Container";

export default function ContactSection() {
  return (
    <section className="py-10 sm:py-16 bg-white border-t border-neutral-100" id="deep-contact-details">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#01652F]/5 p-8 rounded-2xl border border-[#01652F]/10">
          <div className="lg:col-span-8 space-y-3">
            <h4 className="font-lato font-bold text-[#1E2822] text-[18px] sm:text-xl uppercase tracking-wider">
              Require Immediate Reservation Assistance?
            </h4>
            <p className="text-[#7F7F7F] text-xs font-lato leading-relaxed max-w-2xl">
              Get connected directly with our central booking coordinator in Kathmandu. We arrange floating reservations, corporate wellness vouchers, customized marriage spa parties and gift certificates instantly.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end gap-3 flex-wrap">
            <a
              href="mailto:info@tranquilityspa.com.np"
              className="px-5 py-3 rounded-lg border border-[#01652f]/20 hover:border-primary text-primary hover:bg-[#01652F]/5 text-xs font-bold font-lato tracking-widest uppercase transition"
            >
              Email Booking
            </a>
            <a
              href="tel:9887765433"
              className="px-5 py-3 rounded-lg bg-primary hover:bg-[#014E24] text-white text-xs font-bold font-lato tracking-widest uppercase shadow transition flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-white" />
              <span>Call 9887765433</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
