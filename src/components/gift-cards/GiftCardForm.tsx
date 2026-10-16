'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSpa } from '@/providers/spa-provider';
import GiftCardConfig from '@/components/gift-cards/GiftCardConfig';
import GiftCardPreview from '@/components/gift-cards/GiftCardPreview';
import { PRESET_VALUES, OCCASIONS } from '@/data/gift-card.data';
import { getGiftCardCheckoutUrl, validateGiftCardPayload } from '@/services/gift-card.service';
import { ServiceValidationError } from '@/services/base.service';

// Schema field -> key the config card shows the error under
const ERROR_KEYS: Record<string, string> = {
  customAmount: 'amount',
  recipientName: 'recipientName',
  recipientEmail: 'recipientEmail',
};

export default function GiftCardForm() {
  const router = useRouter();
  const { user } = useSpa();

  // The amount comes only from the preset dropdown ('' until one is chosen)
  const [selectedPreset, setSelectedPreset] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState(0);
  const [recipientName, setRecipientName] = useState(user?.fullName || '');
  const [recipientEmail, setRecipientEmail] = useState(user?.email || '');
  const [recipientPhone, setRecipientPhone] = useState(user?.phone || '');
  const [personalMessage, setPersonalMessage] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('now');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Editing a field clears its error
  const clearError = (key: string) =>
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });

  const handlePresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedPreset(e.target.value);
  };

  const handlePaySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const validatedPayload = validateGiftCardPayload({
        customAmount: selectedPreset,
        recipientName,
        recipientEmail,
        recipientPhone,
        selectedOccasion,
      });

      setErrors({});
      const checkoutUrl = getGiftCardCheckoutUrl(validatedPayload);
      router.push(checkoutUrl);
    } catch (error) {
      // Show each problem under its own field
      if (error instanceof ServiceValidationError && error.issues.length > 0) {
        const fieldErrors: Record<string, string> = {};
        for (const issue of error.issues) {
          const key = ERROR_KEYS[String(issue.path[0])] ?? 'form';
          fieldErrors[key] ??= issue.message;
        }
        setErrors(fieldErrors);
      } else {
        setErrors({ form: error instanceof Error ? error.message : 'Please check the form fields.' });
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <GiftCardConfig
        selectedPreset={selectedPreset}
        handlePresetChange={(e) => {
          handlePresetChange(e);
          clearError('amount');
        }}
        PRESET_VALUES={PRESET_VALUES}
        errors={errors}
        OCCASIONS={OCCASIONS}
        selectedOccasion={selectedOccasion}
        setSelectedOccasion={setSelectedOccasion}
        recipientName={recipientName}
        setRecipientName={(value) => {
          setRecipientName(value);
          clearError('recipientName');
        }}
        recipientEmail={recipientEmail}
        setRecipientEmail={(value) => {
          setRecipientEmail(value);
          clearError('recipientEmail');
        }}
        recipientPhone={recipientPhone}
        setRecipientPhone={setRecipientPhone}
        personalMessage={personalMessage}
        setPersonalMessage={setPersonalMessage}
      />

      {/* Anything not tied to a field; spans both columns so the preview stays beside the form */}
      {errors.form && (
        <p className="lg:col-span-2 lg:order-first text-sm text-red-600 font-medium">{errors.form}</p>
      )}
      <GiftCardPreview
        customAmount={selectedPreset}
        recipientName={recipientName}
        deliveryDate={deliveryDate}
        setDeliveryDate={setDeliveryDate}
        handlePaySubmit={handlePaySubmit}
      />
    </div>
  );
}
