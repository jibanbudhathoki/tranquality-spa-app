'use client';

import React from 'react';
import { useSpa } from '@/providers/spa-provider';

interface PaymentBankTransferCardProps {
  initialReason: string;
  initialAmount: string;
}

export default function PaymentBankTransferCard({ initialReason, initialAmount }: PaymentBankTransferCardProps) {
  const { bank, phone } = useSpa().settings;

  return (
    <div 
      className="bg-[#EAE5DB] rounded-[28px] border border-[#DDD7CD] p-8 sm:p-10 shadow-[0_16px_50px_rgba(224,218,206,0.3)] flex flex-col text-left"
      id="bank-details-card"
    >
      <div>
        <h1 className="text-neutral-800 text-[22px] sm:text-[32px] font-normal tracking-tight font-sans">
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
        
        {bank ? (
          <>
            {[
              { label: 'Bank name', value: bank.name },
              { label: 'Account holder name', value: bank.accountHolderName },
            ].map(({ label, value }) =>
              value ? (
                <div key={label}>
                  <span className="text-[10px] sm:text-[11px] font-bold text-[#807B72] uppercase tracking-widest block leading-tight">
                    {label}
                  </span>
                  <p className="text-[14px] sm:text-[16px] font-bold text-neutral-850 mt-1 break-words">{value}</p>
                </div>
              ) : null,
            )}

            <div>
              <span className="text-[10px] sm:text-[11px] font-bold text-[#807B72] uppercase tracking-widest block leading-tight">
                Account number
              </span>
              <p className="text-[14px] sm:text-[16.5px] font-extrabold text-neutral-900 tracking-tight mt-1 font-mono break-all">
                {bank.accountNumber}
              </p>
            </div>

            {(bank.location || bank.managedBy) && (
              <div className="grid grid-cols-2 gap-4 pt-1">
                {[
                  { label: 'Location', value: bank.location },
                  { label: 'Managed by', value: bank.managedBy },
                ].map(({ label, value }) =>
                  value ? (
                    <div key={label}>
                      <span className="text-[10px] sm:text-[11px] font-bold text-[#807B72] uppercase tracking-widest block leading-tight">
                        {label}
                      </span>
                      <p className="text-[14px] sm:text-[16px] font-bold text-neutral-850 mt-1 break-words">{value}</p>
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

        {initialAmount && (
          <div className="mt-4 pt-3 border-t border-[#DDD7CD] flex justify-between items-center bg-[#01652f]/5 px-4 py-2.5 rounded-xl">
            <span className="text-[11px] font-bold text-teal-800 uppercase tracking-wider">Required Amount:</span>
            <span className="text-[15px] sm:text-base font-extrabold text-[#01652f] font-mono">Rs {parseFloat(initialAmount).toLocaleString()}</span>
          </div>
        )}

      </div>
    </div>
  );
}
