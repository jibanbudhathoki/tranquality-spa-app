import React from 'react';

interface PaymentBankTransferCardProps {
  initialReason: string;
  initialAmount: string;
}

export default function PaymentBankTransferCard({ initialReason, initialAmount }: PaymentBankTransferCardProps) {
  return (
    <div 
      className="bg-[#EAE5DB] rounded-[28px] border border-[#DDD7CD] p-8 sm:p-10 shadow-[0_16px_50px_rgba(224,218,206,0.3)] flex flex-col text-left"
      id="bank-details-card"
    >
      <div>
        <h1 className="text-neutral-800 text-[28px] sm:text-[32px] font-normal tracking-tight font-sans">
          Our Bank Details
        </h1>
        <p className="text-neutral-600 text-[13.5px] mt-1 leading-relaxed">
          {initialReason === 'Membership activation' 
            ? 'Membership activation may take few moments.' 
            : 'Treatment block verification will be cleared immediately.'}
        </p>
      </div>

      {/* Listing information block */}
      <div className="space-y-4 pt-8 font-sans">
        
        <div>
          <span className="text-[10px] sm:text-[11px] font-bold text-[#807B72] uppercase tracking-widest block leading-tight">
            BANK NAME
          </span>
          <p className="text-[15px] sm:text-16px font-bold text-neutral-850 mt-1">
            NIC Asia Bank Limited
          </p>
        </div>

        <div>
          <span className="text-[10px] sm:text-[11px] font-bold text-[#807B72] uppercase tracking-widest block leading-tight">
            ACCOUNT HOLDER NAME
          </span>
          <p className="text-[15px] sm:text-16px font-bold text-neutral-850 mt-1">
            Dhanwantari Spa & Wellness Pvt Ltd
          </p>
        </div>

        <div>
          <span className="text-[10px] sm:text-[11px] font-bold text-[#807B72] uppercase tracking-widest block leading-tight">
            ACCOUNT NUMBER
          </span>
          <p className="text-[15.5px] sm:text-[16.5px] font-extrabold text-neutral-900 tracking-tight mt-1 font-mono">
            3044250057425002
          </p>
        </div>

        {/* Two Column Grid */}
        <div className="grid grid-cols-2 gap-4 pt-1">
          <div>
            <span className="text-[10px] sm:text-[11px] font-bold text-[#807B72] uppercase tracking-widest block leading-tight">
              LOCATION
            </span>
            <p className="text-[15px] sm:text-16px font-bold text-neutral-850 mt-1">
              Mid Baneshowr
            </p>
          </div>
          <div>
            <span className="text-[10px] sm:text-[11px] font-bold text-[#807B72] uppercase tracking-widest block leading-tight">
              MANAGED BY
            </span>
            <p className="text-[15px] sm:text-16px font-bold text-neutral-850 mt-1">
              Mid Baneshowr
            </p>
          </div>
        </div>

        {initialAmount && (
          <div className="mt-4 pt-3 border-t border-[#DDD7CD] flex justify-between items-center bg-[#01652f]/5 px-4 py-2.5 rounded-xl">
            <span className="text-[11px] font-bold text-teal-800 uppercase tracking-wider">Required Amount:</span>
            <span className="text-base font-extrabold text-[#01652f] font-mono">Rs {parseFloat(initialAmount).toLocaleString()}</span>
          </div>
        )}

      </div>
    </div>
  );
}
