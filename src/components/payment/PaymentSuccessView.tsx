import React from 'react';
import { Button } from "@/components/ui/Button";
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface PaymentSuccessViewProps {
  fullName: string;
  email: string;
  selectedFile: File | null;
}

export default function PaymentSuccessView({ fullName, email, selectedFile }: PaymentSuccessViewProps) {
  const router = useRouter();

  return (
    <motion.div
      key="payment-success-card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-[28px] border border-[#DDD7CD] p-8 sm:p-11 max-w-lg w-full text-center space-y-6 shadow-[0_24px_55px_rgba(224,218,206,0.35)]"
      id="payment-success-verification-receipt"
    >
      <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto shadow-inner text-[#01652f]">
        <CheckCircle2 className="w-10 h-10 text-[#01652f]" />
      </div>

      <div className="space-y-2 text-center">
        <h2 className="text-neutral-900 font-sans font-bold text-[18px] sm:text-xl uppercase tracking-wider">
          Receipt Uploaded
        </h2>
        <p className="text-xs text-neutral-500 leading-relaxed max-w-[340px] mx-auto font-light">
          Thank you, <strong>{fullName}</strong>. Your payment receipt submission was registered successfully! 
          Our Central Sanctuary administrators will verify the bank transaction and approve your package within the hour.
        </p>
      </div>

      <div className="bg-[#F5F2EB]/80 p-4 rounded-xl border border-[#DDD7CD] text-left text-xs space-y-2">
        <div className="flex justify-between">
          <span className="text-neutral-500">Payer Name:</span>
          <span className="font-bold text-neutral-800">{fullName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-neutral-500">Assigned Email:</span>
          <span className="font-mono font-bold text-neutral-800">{email}</span>
        </div>
        {selectedFile && (
          <div className="flex justify-between">
            <span className="text-neutral-500">Receipt Image:</span>
            <span className="font-bold text-neutral-700 italic max-w-[200px] truncate">{selectedFile.name}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-neutral-500">Approval Channel:</span>
          <span className="font-bold text-amber-600 uppercase tracking-wide text-[10px]">Pending Verification</span>
        </div>
      </div>

      <div className="pt-3 select-none flex flex-col sm:flex-row gap-3">
        <Button variant="unstyled" size="auto"
          type="button"
          onClick={() => router.push('/')}
          className="flex-1 border border-neutral-300 text-neutral-700 hover:bg-neutral-50 text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition duration-200 cursor-pointer text-center"
        >
          Return Home
        </Button>
        <Button variant="unstyled" size="auto"
          type="button"
          onClick={() => router.push('/booking')}
          className="flex-1 bg-[#01652f] hover:bg-[#014e24] text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition duration-200 cursor-pointer text-center shadow-sm"
        >
          Go to Booking
        </Button>
      </div>

    </motion.div>
  );
}
