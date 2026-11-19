'use client';

import React from 'react';
import { useSpa } from '@/providers/spa-provider';

interface MembershipInfoPanelProps {
  tier: any;
  getServiceLabel: () => string;
}

export default function MembershipInfoPanel({ tier, getServiceLabel }: MembershipInfoPanelProps) {
  const { bank, phone } = useSpa().settings;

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

      {/* CARD 2: BANK DETAILS FOR TRANSFERS */}
      <div 
        className="bg-[#EAE5DB] rounded-[24px] border border-[#DDD7CD] p-8 sm:p-10 shadow-[0_4px_30px_rgba(224,218,206,0.15)] text-left"
        id="membership-bank-details-card"
      >
        <div className="space-y-1">
          <h2 className="text-[#1A1A1A] text-[28px] sm:text-[31px] font-normal tracking-tight">
            Our Bank Details
          </h2>
          <p className="text-neutral-600 text-[13.5px] font-light">
            Membership activation may take few moments.
          </p>
        </div>

        {/* Bank Details stack */}
        <div className="space-y-4 pt-8 font-sans">
          
          {bank ? (
            <>
              {[
                { label: 'Bank name', value: bank.name },
                { label: 'Account holder name', value: bank.accountHolderName },
              ].map(({ label, value }) =>
                value ? (
                  <div key={label}>
                    <span className="text-[10.5px] font-bold text-neutral-500 uppercase tracking-widest block leading-none">{label}</span>
                    <p className="text-[15px] sm:text-[15.5px] font-bold text-neutral-850 mt-1.5 break-words">{value}</p>
                  </div>
                ) : null,
              )}

              <div>
                <span className="text-[10.5px] font-bold text-neutral-500 uppercase tracking-widest block leading-none">Account number</span>
                <p className="text-[16px] sm:text-[17px] font-bold text-neutral-900 mt-1.5 font-mono tracking-tight text-left break-all">
                  {bank.accountNumber}
                </p>
              </div>

              {(bank.location || bank.managedBy) && (
                <div className="grid grid-cols-2 gap-4 pt-1 text-left">
                  {[
                    { label: 'Location', value: bank.location },
                    { label: 'Managed by', value: bank.managedBy },
                  ].map(({ label, value }) =>
                    value ? (
                      <div key={label}>
                        <span className="text-[10.5px] font-bold text-neutral-500 uppercase tracking-widest block leading-none">{label}</span>
                        <p className="text-[15px] sm:text-[15.5px] font-bold text-neutral-850 mt-1.5 break-words">{value}</p>
                      </div>
                    ) : null,
                  )}
                </div>
              )}
            </>
          ) : (
            <p className="text-[14px] text-neutral-700 leading-relaxed">
              Bank details are unavailable right now. Please contact us{phone ? ` on ${phone}` : ''} for transfer details.
            </p>
          )}

        </div>

      </div>

    </div>
  );
}
