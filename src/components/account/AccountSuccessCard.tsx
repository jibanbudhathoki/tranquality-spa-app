import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

interface AccountSuccessCardProps {
  motionKey: string;
  title: string;
  description: string;
  id: string;
}

export default function AccountSuccessCard({ motionKey, title, description, id }: AccountSuccessCardProps) {
  return (
    <motion.div
      key={motionKey}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-[32px] p-6 sm:p-12 w-full max-w-[460px] shadow-[0_24px_64px_rgba(30,40,34,0.09)] border border-white/60 text-center space-y-5"
      id={id}
    >
      <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-[#01652f]">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      <div className="space-y-1.5">
        <h2 className="font-sans font-bold text-[18px] sm:text-xl uppercase tracking-wider text-neutral-900">
          {title}
        </h2>
        <p className="text-xs text-neutral-500 leading-relaxed max-w-[300px] mx-auto">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
