import React from 'react';
import { Button } from "@/components/ui/Button";
import { XCircle } from 'lucide-react';

interface CancelModalProps {
  showCancelConfirm: boolean;
  setShowCancelConfirm: (show: boolean) => void;
  handleCancelReservation: () => void;
}

export default function CancelModal({
  showCancelConfirm,
  setShowCancelConfirm,
  handleCancelReservation
}: CancelModalProps) {
  if (!showCancelConfirm) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        id="cancel-modal-backdrop"
        onClick={() => setShowCancelConfirm(false)} 
        className="absolute inset-0 bg-neutral-950/50 backdrop-blur-xs" 
      />
      <div 
        id="cancel-modal-content"
        className="bg-white rounded-[24px] p-6 sm:p-8 space-y-6 max-w-sm w-full relative z-10 border border-neutral-100 shadow-2xl text-left"
      >
        <div className="w-12 h-12 rounded-full bg-red-50 text-red-650 flex items-center justify-center">
          <XCircle className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h3 className="font-sans font-bold text-neutral-900 text-lg uppercase tracking-wide">
            Cancel Appointment?
          </h3>
          <p className="text-xs text-neutral-450 font-normal leading-relaxed">
            This action is irreversible and releases this timeframe slot to other guests waiting for botanical treatment. No penalties will be charged.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 select-none pt-2">
          <Button variant="unstyled" size="auto"
            id="cancel-modal-dismiss"
            onClick={() => setShowCancelConfirm(false)}
            className="py-2.5 border border-neutral-200 text-neutral-600 text-xs font-bold uppercase rounded-xl hover:bg-neutral-50 cursor-pointer text-center"
          >
            Keep Booking
          </Button>
          <Button variant="unstyled" size="auto"
            id="cancel-modal-confirm"
            onClick={handleCancelReservation}
            className="py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase rounded-xl shadow-xs cursor-pointer text-center"
          >
            Cancel Slot
          </Button>
        </div>
      </div>
    </div>
  );
}
