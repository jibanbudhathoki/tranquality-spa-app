import React from 'react';
import { Button } from "@/components/ui/Button";
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  latestBookingId: string;
}

export default function SuccessModal({ isOpen, onClose, latestBookingId }: SuccessModalProps) {
  const router = useRouter();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-neutral-950/50 backdrop-blur-xs"
          />
          
          {/* Box container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-[24px] max-w-sm w-full p-8 relative z-10 border border-neutral-100 shadow-2xl text-center space-y-6"
          >
            
            <div className="w-14 h-14 bg-emerald-50 text-[#01652f] rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-8 h-8 text-[#01652f]" />
            </div>

            <div className="space-y-2">
              <h3 className="text-neutral-900 font-sans font-bold text-lg uppercase tracking-wider">
                Payment Processed
              </h3>
              <p className="text-xs text-neutral-450 leading-relaxed max-w-[280px] mx-auto">
                Your premium block at <strong>Hotel Soaltee</strong> is secured successfully. Happy relaxing!
              </p>
              <div className="mt-4 bg-[#F5F2EB] p-2.5 rounded-lg border border-[#DDD7CD] text-xs font-mono inline-block">
                <span className="text-neutral-500 mr-2 uppercase tracking-wide text-[10px]">Reference Code:</span>
                <span className="text-neutral-800 font-bold">{latestBookingId}</span>
              </div>
            </div>

            <div className="pt-2">
              <Button variant="unstyled" size="auto"
                onClick={() => {
                  onClose();
                  // Redirect to final interactive ticket page
                  router.push(`/booking/${latestBookingId}`);
                }}
                className="w-full bg-[#01652f] hover:bg-[#014e24] text-white text-xs font-bold uppercase tracking-widest py-3 rounded-xl transition shadow-sm cursor-pointer select-none"
              >
                View Reservation Ticket
              </Button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
