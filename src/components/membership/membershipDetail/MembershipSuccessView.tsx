import React from 'react';
import { Button } from "@/components/ui/Button";
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface MembershipSuccessViewProps {
  fullName: string;
  tier: any;
  phone: string;
  id: string;
  getServiceLabel: () => string;
}

export default function MembershipSuccessView({ fullName, tier, phone, id, getServiceLabel }: MembershipSuccessViewProps) {
  const router = useRouter();

  return (
    <motion.div
      key="submit-success-view"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-[28px] border border-[#DDD7CD] p-8 sm:p-11 max-w-lg w-full text-center space-y-6 shadow-[0_24px_55px_rgba(224,218,206,0.3)]"
      id="checkout-success-feedback-block"
    >
      <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-[#01652f]">
        <CheckCircle2 className="w-10 h-10 text-[#01652F]" />
      </div>

      <div className="space-y-2 text-center">
        <h2 className="text-neutral-900 font-sans font-bold text-xl uppercase tracking-wider">
          Receipt Registered
        </h2>
        <p className="text-xs text-neutral-500 leading-relaxed max-w-[340px] mx-auto font-light">
          Thank you, <strong>{fullName}</strong>. Your membership activation slip has been received successfully! 
          Our sanctuary supervisors will review the transaction receipt and activate your vip status within 15-30 minutes.
        </p>
      </div>

      {/* Receipt Summary Table */}
      <div className="bg-[#F5F2EB]/85 p-5 rounded-xl border border-[#DDD7CD] text-left text-xs space-y-2.5 font-sans">
        <div className="flex justify-between">
          <span className="text-neutral-500 font-light">Service Package:</span>
          <span className="font-bold text-neutral-850">{getServiceLabel()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-500 font-light">Package Cost:</span>
          <span className="font-semibold text-[#01652F]">Rs {tier.price || '25000'}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-500 font-light">Contact Number:</span>
          <span className="font-mono text-neutral-850 font-bold">{phone}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-500 font-light">Verification Code:</span>
          <span className="font-bold text-emerald-800 tracking-wider font-mono text-[10px]">PND-MEM-{id.toUpperCase()}</span>
        </div>
      </div>

      {/* Action buttons redirects */}
      <div className="pt-3 select-none flex flex-col sm:flex-row gap-3">
        <Button variant="unstyled" size="auto"
          type="button"
          onClick={() => router.push('/')}
          className="flex-1 border border-neutral-300 text-neutral-700 hover:bg-neutral-50 text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition cursor-pointer text-center font-lato"
        >
          Go to Homepage
        </Button>
        <Button variant="unstyled" size="auto"
          type="button"
          onClick={() => router.push('/booking')}
          className="flex-1 bg-[#01652f] hover:bg-[#014e24] text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl transition cursor-pointer text-center font-lato shadow-md"
        >
          Book Services
        </Button>
      </div>

    </motion.div>
  );
}
