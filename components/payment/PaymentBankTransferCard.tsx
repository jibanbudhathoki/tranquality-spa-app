import React from 'react';

interface PaymentBankTransferCardProps {
  initialReason: string;
  initialAmount: string;
}

export default function PaymentBankTransferCard({ initialReason, initialAmount }: PaymentBankTransferCardProps) {
  return (
    <div 
      className="bg-[#EAE5DB] rounded-[28px] border border-[#DDD7CD] p-8 sm:p-10 shadow-[0_16px_50px_rgba(224,218,206,0.3)] flex flex-col justify-between text-left"
      id="direct-bank-transfer-card"
    >
      <div>
        <h1 className="text-neutral-800 text-[28px] sm:text-[32px] font-normal tracking-tight font-sans">
          Direct Bank Transfer
        </h1>
        <p className="text-neutral-600 text-[13.5px] mt-1 leading-relaxed">
          {initialReason === 'Membership activation' 
            ? 'Membership activation may take few moments.' 
            : 'Treatment block verification will be cleared immediately.'}
        </p>

        <div className="mt-8">
          <span className="text-[11px] font-sans font-extrabold uppercase tracking-widest text-[#5C5C5C] block mb-3.5">
            SCAN QR CODE FOR INSTANT PAYMENT
          </span>
          
          {/* Highly authentic high-fidelity QR core SVG card matching direct Nepalese payment nodes */}
          <div className="bg-white p-6 rounded-2xl inline-block shadow-[0_6px_25px_rgba(0,0,0,0.04)] border border-neutral-100 max-w-[210px] w-full select-none">
            <svg viewBox="0 0 100 100" className="w-full h-auto text-neutral-800" fill="none" stroke="currentColor" strokeWidth="0">
              {/* QR Square Finders */}
              {/* Top Left */}
              <path d="M5 5h24v24H5V5zm6 6h12v12H11V11zm3 3h6v6h-6v-6z" fill="currentColor" />
              {/* Top Right */}
              <path d="M71 5h24v24H71V5zm6 6h12v12H77V11zm3 3h6v6h-6v-6z" fill="currentColor" />
              {/* Bottom Left */}
              <path d="M5 71h24v24H5V71zm6 6h12v12H11V77zm3 3h6v6h-6v-6z" fill="currentColor" />
              {/* Align pattern */}
              <path d="M75 75h10v10H75v-10zm2 2h6v6h-6v-6z" fill="currentColor" />
              {/* Random mock QR pixels */}
              <rect x="38" y="5" width="6" height="6" fill="currentColor" />
              <rect x="44" y="11" width="6" height="6" fill="currentColor" />
              <rect x="56" y="5" width="10" height="6" fill="currentColor" />
              <rect x="38" y="23" width="12" height="6" fill="currentColor" />
              <rect x="56" y="20" width="6" height="6" fill="currentColor" />
              <rect x="14" y="38" width="6" height="12" fill="currentColor" />
              <rect x="5" y="56" width="6" height="6" fill="currentColor" />
              <rect x="23" y="50" width="12" height="6" fill="currentColor" />
              
              <rect x="38" y="38" width="8" height="8" fill="currentColor" />
              <rect x="50" y="38" width="14" height="6" fill="currentColor" />
              <rect x="38" y="56" width="6" height="12" fill="currentColor" />
              <rect x="50" y="50" width="12" height="6" fill="currentColor" />
              
              <rect x="71" y="38" width="6" height="6" fill="currentColor" />
              <rect x="83" y="44" width="12" height="12" fill="currentColor" />
              <rect x="77" y="62" width="6" height="6" fill="currentColor" />
              <rect x="56" y="71" width="10" height="6" fill="currentColor" />
              <rect x="38" y="83" width="18" height="6" fill="currentColor" />
              <rect x="62" y="89" width="6" height="6" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      {/* Listing information block */}
      <div className="space-y-4 pt-10 sm:pt-14 font-sans">
        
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
