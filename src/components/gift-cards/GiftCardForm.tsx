'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSpa } from '@/providers/spa-provider';
import GiftCardConfig from '@/components/gift-cards/GiftCardConfig';
import GiftCardPreview from '@/components/gift-cards/GiftCardPreview';
import { PRESET_VALUES, OCCASIONS } from '@/data/gift-card.data';
import { getGiftCardCheckoutUrl, validateGiftCardPayload } from '@/services/gift-card.service';

export default function GiftCardForm() {
  const router = useRouter();
  const { user } = useSpa();

  const [selectedPreset, setSelectedPreset] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState(0);
  const [recipientName, setRecipientName] = useState(user?.fullName || '');
  const [recipientEmail, setRecipientEmail] = useState(user?.email || '');
  const [recipientPhone, setRecipientPhone] = useState(user?.phone || '');
  const [personalMessage, setPersonalMessage] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('now');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handlePresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedPreset(val);
    if (val) {
      setCustomAmount(val);
    }
  };

  const handleAmountInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomAmount(val);
    if (['2000', '5000', '10000', '15000', '20000'].includes(val)) {
      setSelectedPreset(val);
    } else {
      setSelectedPreset('');
    }
  };

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const validatedPayload = validateGiftCardPayload({
        customAmount,
        recipientName,
        recipientEmail,
        recipientPhone,
        selectedOccasion,
      });

      setErrors({});
      const checkoutUrl = getGiftCardCheckoutUrl(validatedPayload);
      router.push(checkoutUrl);
    } catch (error) {
      if (error instanceof Error) {
        setErrors({ form: error.message });
      } else {
        setErrors({ form: 'Please check the form fields.' });
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <GiftCardConfig
        selectedPreset={selectedPreset}
        handlePresetChange={handlePresetChange}
        PRESET_VALUES={PRESET_VALUES}
        customAmount={customAmount}
        handleAmountInput={handleAmountInput}
        errors={errors}
        OCCASIONS={OCCASIONS}
        selectedOccasion={selectedOccasion}
        setSelectedOccasion={setSelectedOccasion}
        recipientName={recipientName}
        setRecipientName={setRecipientName}
        recipientEmail={recipientEmail}
        setRecipientEmail={setRecipientEmail}
        recipientPhone={recipientPhone}
        setRecipientPhone={setRecipientPhone}
      />

      {errors.form && (
        <div className="text-sm text-red-600 font-medium mb-4">
          {errors.form}
        </div>
      )}
      <GiftCardPreview
        personalMessage={personalMessage}
        setPersonalMessage={setPersonalMessage}
        customAmount={customAmount}
        recipientName={recipientName}
        deliveryDate={deliveryDate}
        setDeliveryDate={setDeliveryDate}
        handlePaySubmit={handlePaySubmit}
      />
    </div>
  );
}
