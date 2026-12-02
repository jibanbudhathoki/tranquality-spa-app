'use client';

import React from 'react';
import Image from 'next/image';
import { APP_STORE_URL, GOOGLE_PLAY_URL } from '@/constants/app-links';
import { useSpa } from '@/providers/spa-provider';

const FALLBACK_DESCRIPTION =
  'Elevate your wellness journey with the Tranquility Spa app. Earn exclusive loyalty points with every massage, facial, or therapy session and redeem them for complimentary treatments.';
const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1000&auto=format&fit=crop';

export default function AppPromoSection() {
  const { appPromo, appStoreUrl, playStoreUrl } = useSpa().settings;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2" id="app-promo-section">
      {/* Left side — dark green with text & store badges */}
      <div className="bg-[#4A5D52] p-6 sm:p-14 lg:p-16 lg:pl-20 flex flex-col justify-center space-y-5">
        <h3 className="font-lato font-medium text-[22px] sm:text-[32px] text-white leading-[1.2]">
          {appPromo?.title ?? (
            <>
              Serenity in your<br /> Pocket
            </>
          )}
        </h3>
        
        <p className="font-lato font-normal text-[14px] sm:text-[16px] text-white/75 leading-[1.6] max-w-[420px]">
          {appPromo?.description ?? FALLBACK_DESCRIPTION}
        </p>

        {/* App Store & Google Play Badges */}
        <div className="flex flex-wrap items-center gap-4 pt-4 select-none">
          {/* App Store */}
          <a 
            href={appStoreUrl ?? APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download on the App Store"
            className="flex items-center gap-3 bg-black text-white pl-3 pr-5 py-2.5 rounded-xl transition hover:bg-neutral-900"
          >
            <div className="w-[34px] h-[34px] bg-[#149FFA] rounded-lg flex items-center justify-center text-white shadow-sm">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.19.67-2.91 1.49-.63.72-1.18 1.87-1.03 2.98 1.1.09 2.22-.59 2.95-1.41z"/>
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-white/60 font-lato leading-none">Download on the</span>
              <span className="text-[14px] sm:text-[15px] font-bold font-lato mt-0.5 leading-tight">App Store</span>
            </div>
          </a>

          {/* Google Play */}
          <a 
            href={playStoreUrl ?? GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get it on Google Play"
            className="flex items-center gap-3 bg-black text-white pl-3 pr-5 py-2.5 rounded-xl transition hover:bg-neutral-900"
          >
            <div className="w-[34px] h-[34px] flex items-center justify-center">
              <svg className="w-7 h-7" viewBox="0 0 512 512">
                <path fill="#00e676" d="M371.4 340.4L104.6 494.5c24.6 24.3 64.9 21.6 86.2-9.3l180.6-144.8z"/>
                <path fill="#ffeb3b" d="M371.4 171.6L190.8 26.8c-21.3-30.8-61.6-33.5-86.2-9.2l266.8 154z"/>
                <path fill="#ff1744" d="M472.1 230c25.4 14.6 25.4 39.4 0 54l-100.7 56.4L322.2 256l49.2-84.4z"/>
                <path fill="#00b0ff" d="M104.6 17.6c-13.4 13.2-21 33.1-21 57.1v362.5c0 24 7.6 43.9 21 57.1l185-185.3H104.6z"/>
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-white/60 font-lato leading-none">Get it on</span>
              <span className="text-[14px] sm:text-[15px] font-bold font-lato mt-0.5 leading-tight">Google Play</span>
            </div>
          </a>
        </div>
      </div>

      {/* Right side — CMS photo full-bleed; otherwise the placeholder phone mockup */}
      {appPromo?.image ? (
        <div className="relative h-[300px] sm:h-[400px] lg:h-auto lg:min-h-[480px] bg-[#B8C5BE] overflow-hidden">
          <Image
            src={appPromo.image}
            alt={appPromo.title ?? 'Tranquility Spa app'}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>
      ) : (
        <div className="relative h-[400px] sm:h-[480px] lg:h-auto bg-[#B8C5BE] flex items-end justify-center overflow-hidden">
          <Image
            src={FALLBACK_IMAGE}
            alt="Hand holding phone with Tranquility Spa app"
            fill
            className="object-cover object-center opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 w-[260px] sm:w-[300px] h-[400px] sm:h-[480px] mb-0">
            <Image
              src={FALLBACK_IMAGE}
              alt="App screenshot on phone"
              fill
              className="object-contain object-bottom"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </section>
  );
}
