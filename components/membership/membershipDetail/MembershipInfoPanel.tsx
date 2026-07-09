import React from 'react';

interface MembershipInfoPanelProps {
  tier: any;
  getServiceLabel: () => string;
}

export default function MembershipInfoPanel({ tier, getServiceLabel }: MembershipInfoPanelProps) {
  return (
    <div className="space-y-8 flex flex-col justify-start" id="membership-left-col-stack">
      {/* CARD 1: MEMBERSHIP METADATA BLOCK */}
      <div 
        className="bg-[#EAE5DB] rounded-[24px] border border-[#DDD7CD] p-8 shadow-[0_4px_25px_rgba(224,218,206,0.15)] text-left"
        id="membership-details-summary-card"
      >
        <h2 className="text-[#1A1A1A] text-[28px] font-normal tracking-tight mb-6">
          Membership Details
        </h2>

        <div className="space-y-4 text-[15px] sm:text-[15.5px] font-sans">
          {/* Dynamic service label matching exact screenshot spelling typo "Memnbership" */}
          <div className="flex items-center">
            <span className="w-24 text-neutral-600 font-light text-left shrink-0">Service :</span>
            <span className="font-medium text-neutral-900">{getServiceLabel()}</span>
          </div>

          <div className="flex items-center">
            <span className="w-24 text-neutral-600 font-light text-left shrink-0">Price :</span>
            <span className="font-medium text-neutral-900">Rs {tier.price || '25000'}</span>
          </div>

          <div className="flex items-center">
            <span className="w-24 text-neutral-600 font-light text-left shrink-0">Validity :</span>
            <span className="font-medium text-neutral-900">{tier.durationMonths || '9'} months</span>
          </div>
        </div>
      </div>

      {/* CARD 2: INSTANT BANK TRANSFER QR CODES */}
      <div 
        className="bg-[#EAE5DB] rounded-[24px] border border-[#DDD7CD] p-8 sm:p-10 shadow-[0_4px_30px_rgba(224,218,206,0.15)] text-left"
        id="membership-bank-qr-card"
      >
        <div className="space-y-1">
          <h2 className="text-[#1A1A1A] text-[28px] sm:text-[31px] font-normal tracking-tight">
            Direct Bank Transfer
          </h2>
          <p className="text-neutral-600 text-[13.5px] font-light">
            Membership activation may take few moments.
          </p>
        </div>

        {/* SCAN QR INSTRUCTIONS */}
        <div className="mt-8">
          <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-[#5C5C5C] block mb-3">
            SCAN QR CODE FOR INSTANT PAYMENT
          </span>

          {/* Accurate QR Outline Block */}
          <div className="bg-white p-5 rounded-2xl inline-block shadow-sm border border-neutral-100 max-w-[195px] w-full select-none">
            <svg viewBox="0 0 100 100" className="w-full h-auto text-neutral-850" fill="none" stroke="currentColor" strokeWidth="0">
              {/* Target Finders */}
              <path d="M5 5h24v24H5V5zm6 6h12v12H11V11zm3 3h6v6h-6v-6z" fill="currentColor" />
              <path d="M71 5h24v24H71V5zm6 6h12v12H77V11zm3 3h6v6h-6v-6z" fill="currentColor" />
              <path d="M5 71h24v24H5V71zm6 6h12v12H11V77zm3 3h6v6h-6v-6z" fill="currentColor" />
              <path d="M75 75h10v10H75v-10zm2 2h6v6h-6v-6z" fill="currentColor" />
              {/* Pixel blocks */}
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

        {/* Bank Details stack */}
        <div className="space-y-4 pt-10 font-sans">
          
          <div>
            <span className="text-[10.5px] font-bold text-neutral-500 uppercase tracking-widest block leading-none">
              BANK NAME
            </span>
            <p className="text-[15px] sm:text-[15.5px] font-bold text-neutral-850 mt-1.5">
              NIC Asia Bank Limited
            </p>
          </div>

          <div>
            <span className="text-[10.5px] font-bold text-neutral-500 uppercase tracking-widest block leading-none">
              ACCOUNT HOLDER NAME
            </span>
            <p className="text-[15px] sm:text-[15.5px] font-bold text-neutral-850 mt-1.5">
              Dhanwantari Spa & Wellness Pvt Ltd
            </p>
          </div>

          <div>
            <span className="text-[10.5px] font-bold text-neutral-500 uppercase tracking-widest block leading-none">
              ACCOUNT NUMBER
            </span>
            <p className="text-[16px] sm:text-[17px] font-bold text-neutral-900 mt-1.5 font-mono tracking-tight text-left">
              3044250057425002
            </p>
          </div>

          {/* Dual Column grid for Location/Manager matching standard receipt layout */}
          <div className="grid grid-cols-2 gap-4 pt-1 text-left">
            <div>
              <span className="text-[10.5px] font-bold text-neutral-500 uppercase tracking-widest block leading-none">
                LOCATION
              </span>
              <p className="text-[15px] sm:text-[15.5px] font-bold text-neutral-850 mt-1.5">
                Mid Baneshowr
              </p>
            </div>
            <div>
              <span className="text-[10.5px] font-bold text-neutral-500 uppercase tracking-widest block leading-none">
                MANAGED BY
              </span>
              <p className="text-[15px] sm:text-[15.5px] font-bold text-neutral-850 mt-1.5">
                Mid Baneshowr
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
