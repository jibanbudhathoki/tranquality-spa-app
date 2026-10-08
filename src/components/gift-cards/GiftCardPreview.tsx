import React from 'react';
import { Button } from "@/components/ui/Button";
import { Info } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

interface GiftCardPreviewProps {
  personalMessage: string;
  setPersonalMessage: (val: string) => void;
  customAmount: string;
  recipientName: string;
  deliveryDate: string;
  setDeliveryDate: (val: string) => void;
  handlePaySubmit: (e: React.FormEvent) => void;
}

export default function GiftCardPreview({
  personalMessage,
  setPersonalMessage,
  customAmount,
  recipientName,
  deliveryDate,
  setDeliveryDate,
  handlePaySubmit
}: GiftCardPreviewProps) {
  return (
    <div 
      className="bg-white rounded-[24px] border border-[#E3DCD2] p-8 sm:p-10 shadow-[0_8px_30px_rgba(224,218,206,0.2)] text-left flex flex-col justify-between space-y-6"
      id="giftcard-right-preview-card"
    >
      <div className="space-y-6">
        {/* Optional greeting message block */}
        <div className="space-y-2">
          <label className="text-[13px] font-medium text-neutral-700 block">
            Message (Optional)
          </label>
          <Textarea
            rows={4}
            placeholder="Write a personal message"
            value={personalMessage}
            onChange={(e) => setPersonalMessage(e.target.value)}
            className="w-full bg-[#FFFFFF] border border-[#DDD7CD] rounded-xl px-4 py-3 text-[13.5px] text-neutral-800 placeholder-neutral-400 focus:outline-none focus:border-[#01652f]/60 focus:ring-1 focus:ring-[#01652f]/45 transition shadow-sm resize-none"
          />
        </div>

        {/* Selector label */}
        <div className="space-y-3">
          <label className="text-[13.5px] font-medium text-neutral-700 block">
            Select your gift Card
          </label>
          
          {/* 100% High Fidelity Replica of custom "Happy Anniversary" graphic inside of screenshot */}
          <div 
            className="w-full aspect-[1.58/1] rounded-2xl relative border border-[#C5DFD6] overflow-hidden shadow-md flex flex-col justify-between p-6 select-none bg-[#D7ECE6]"
            id="authentic-anniversary-card-view"
          >
            {/* Miniature Branding Sticker Badge top-right corner */}
            <div className="absolute top-4 right-4 bg-white/95 rounded-md px-2 py-1 flex items-center gap-1 shadow-sm border border-neutral-100 z-20">
              <svg viewBox="0 0 120 120" className="w-[18px] h-[18px] text-[#01652F]" fill="none">
                <circle cx="60" cy="62" r="42" fill="#FFAA00" />
                <path d="M60 20 L62 42 h-4 Z" fill="#015225" />
                <path d="M60 38 L68 49 C60 48 60 48 52 49 Z" fill="#01652F" />
                <path d="M60 51 L76 66 L60 64 L44 66 Z" fill="#01652F" />
                <path d="M48 76 C42 82 45 88 56 88 C68 88 78 84 76 74 C74 64 63 60 63 67 Z" fill="#FFFFFF" />
              </svg>
              <div className="flex flex-col text-[4px] leading-tight font-sans tracking-tight">
                <span className="font-extrabold text-[#01652F]">TRANQUILITY SPA</span>
                <span className="text-neutral-500 scale-[0.8] origin-left italic">"Balancing Body, Mind & Spirit"</span>
              </div>
            </div>

            {/* Handwriting Calligraphy Style Title Card Section */}
            <div className="pt-2 text-center relative z-10 w-full">
              <span 
                className="text-[#6D3852] font-semibold text-2xl tracking-wide block drop-shadow-sm"
                style={{ fontFamily: "'Brush Script MT', cursive, sans-serif" }}
              >
                Happy Anniversary
              </span>
            </div>

            {/* Kissing Bluebirds Vector Illustration center of card */}
            <div className="w-full flex justify-center items-center relative py-1 my-auto">
              
              {/* Outline Pink/Red Levitating Heart */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-12">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-rose-400 fill-transparent stroke-rose-400 stroke-2 animate-bounce">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>

              {/* Highly authentic Birds with orange beaks meeting in middle */}
              <div className="flex items-end justify-center w-52 h-26">
                <svg viewBox="0 0 200 100" className="w-full h-auto">
                  
                  {/* LEFT BIRD (Facing Right Selection) */}
                  <g transform="translate(25, 10)">
                    {/* Body shape shadow */}
                    <path d="M 15 45 C 5 45, 5 25, 25 15 C 45 5, 55 15, 60 25 C 62 30, 48 45, 45 45 Z" fill="#88D4DF" />
                    {/* Main Body */}
                    <path d="M 20 50 C 10 50, 10 30, 30 20 C 50 10, 60 20, 65 30 C 67 35, 53 50, 50 50 Z" fill="#4FB4C4" />
                    {/* Head structure */}
                    <circle cx="55" cy="25" r="14" fill="#4FB4C4" />
                    {/* Eye */}
                    <circle cx="58" cy="22" r="2" fill="#1A1A1A" />
                    {/* Wing detailed */}
                    <path d="M 28 35 C 22 35, 22 43, 33 45 C 38 46, 38 35, 28 35 Z" fill="#2E7E8B" />
                    {/* Beak */}
                    <path d="M 68 22 L 78 26 L 68 30 Z" fill="#F59E0B" />
                    {/* Feathery tail */}
                    <path d="M 15 45 C 8 46, 0 52, 4 58 L 22 49 Z" fill="#217D8D" />
                  </g>

                  {/* RIGHT BIRD (Facing Left Selection) */}
                  <g transform="translate(110, 10)">
                    {/* Body shadow */}
                    <path d="M 50 45 C 60 45, 60 25, 40 15 C 20 5, 10 15, 5 25 C 3 30, 17 45, 20 45 Z" fill="#88D4DF" />
                    {/* Main Body */}
                    <path d="M 45 50 C 55 50, 55 30, 35 20 C 15 10, 5 20, 0 30 C -2 35, 12 50, 15 50 Z" fill="#4FB4C4" />
                    {/* Head structure */}
                    <circle cx="10" cy="25" r="14" fill="#4FB4C4" />
                    {/* Eye */}
                    <circle cx="7" cy="22" r="2" fill="#1A1A1A" />
                    {/* Wing detailed */}
                    <path d="M 37 35 C 43 35, 43 43, 32 45 C 27 46, 27 35, 37 35 Z" fill="#2E7E8B" />
                    {/* Beak */}
                    <path d="M -2 22 L -12 26 L -2 30 Z" fill="#F59E0B" />
                    {/* Feathery tail */}
                    <path d="M 50 45 C 57 46, 65 52, 61 58 L 43 49 Z" fill="#217D8D" />
                  </g>
                  
                </svg>
              </div>

            </div>

            {/* Elegant vintage scrollwork wrought iron gate design bottom center */}
            <div className="absolute bottom-0 left-0 right-0 h-10 w-full z-10 px-4 opacity-80 pointer-events-none">
              <svg viewBox="0 0 300 40" className="w-full h-full text-[#24545F]" fill="none" stroke="currentColor" strokeWidth="1.6">
                {/* Symmetrical left-branching loops */}
                <path d="M 150 35 C 130 35, 120 15, 105 15 C 90 15, 80 32, 65 32 C 50 32, 40 15, 20 15 C 10 15, 5 25, 10 32" strokeLinecap="round" />
                <path d="M 105 15 C 105 5, 85 5, 85 15 C 85 25, 115 25, 120 35" strokeLinecap="round" strokeWidth="1.2" />
                {/* Symmetrical right-branching loops */}
                <path d="M 150 35 C 170 35, 180 15, 195 15 C 210 15, 220 32, 235 32 C 250 32, 260 15, 280 15 C 290 15, 295 25, 290 32" strokeLinecap="round" />
                <path d="M 195 15 C 195 5, 215 5, 215 15 C 215 25, 185 25, 180 35" strokeLinecap="round" strokeWidth="1.2" />
                {/* Central heart-like joining loops */}
                <path d="M 150 35 C 145 20, 140 10, 150 10 C 160 10, 155 20, 150 35 Z" fill="none" />
              </svg>
            </div>

            {/* Tiny live custom values display inside card if typed */}
            {customAmount && (
              <div className="absolute bottom-4 left-4 text-[10px] font-mono font-bold text-[#24545F]/75 tracking-tight">
                VALUE: NRs. {parseInt(customAmount).toLocaleString()}
              </div>
            )}

            {recipientName && (
              <div className="absolute bottom-4 right-4 text-[9px] font-sans font-medium text-[#24545F]/75 truncate max-w-[150px]">
                FOR: {recipientName}
              </div>
            )}

          </div>
        </div>

        {/* Delivery Date radio inputs stacked vert as in screenshot */}
        <div className="space-y-2 pt-2">
          <span className="text-[13.5px] font-semibold text-neutral-700 block text-left">
            Delivery Date
          </span>
          
          <div className="flex flex-col gap-2 pt-1 text-left">
            {/* Send Now Button */}
            <Button variant="unstyled" size="auto"
              type="button"
              onClick={() => setDeliveryDate('now')}
              className="flex items-center gap-3 select-none cursor-pointer"
            >
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                deliveryDate === 'now' 
                  ? 'border-[#01652f]' 
                  : 'border-neutral-300 bg-white'
              }`}>
                {deliveryDate === 'now' && (
                  <div className="w-2.5 h-2.5 rounded-full bg-[#01652f]" />
                )}
              </div>
              <span className={`text-[13.5px] font-sans leading-none ${
                deliveryDate === 'now' ? 'text-[#01652f] font-medium' : 'text-neutral-700 font-light'
              }`}>
                Send now
              </span>
            </Button>

            {/* Send Later Button */}
            <Button variant="unstyled" size="auto"
              type="button"
              onClick={() => setDeliveryDate('later')}
              className="flex items-center gap-3 select-none cursor-pointer"
            >
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-all ${
                deliveryDate === 'later' 
                  ? 'border-[#01652f]' 
                  : 'border-neutral-300 bg-white'
              }`}>
                {deliveryDate === 'later' && (
                  <div className="w-2.5 h-2.5 rounded-full bg-[#01652f]" />
                )}
              </div>
              <span className={`text-[13.5px] font-sans leading-none ${
                deliveryDate === 'later' ? 'text-[#01652f] font-medium' : 'text-neutral-700 font-light'
              }`}>
                Send later
              </span>
            </Button>
          </div>
        </div>

      </div>

      {/* Submit Action Center */}
      <div className="space-y-4 pt-6 select-none">
        
        {/* Massive Center Pill Button */}
        <Button variant="unstyled" size="auto"
          type="button"
          onClick={handlePaySubmit}
          className="w-full bg-[#01652f] hover:bg-[#014e24] text-white text-sm font-semibold tracking-wide py-3.5 rounded-xl transition duration-200 cursor-pointer shadow-md active:scale-[0.98] text-center"
        >
          Preview and Pay
        </Button>

        {/* Verified warning bottom text */}
        <div className="flex items-start gap-2.5 text-[12.5px] text-neutral-600 font-light leading-relaxed px-1">
          <Info className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
          <span>
            This gift card can be redeemed for any spa service or product
          </span>
        </div>

      </div>

    </div>
  );
}
