'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { addDays, format } from 'date-fns';
import { useSpa } from '@/providers/spa-provider';
import GiftCardConfig from '@/components/gift-cards/GiftCardConfig';
import GiftCardPreview, { SendMode } from '@/components/gift-cards/GiftCardPreview';
import GiftCardPaymentPanel from '@/components/gift-cards/GiftCardPaymentPanel';
import GiftCardSuccessView from '@/components/gift-cards/GiftCardSuccessView';
import { OCCASIONS, Occasion } from '@/data/gift-card.data';
import { validateGiftCardPayload } from '@/services/gift-card.service';
import { ServiceValidationError } from '@/services/base.service';
import { confirmGiftCardPayment, createGiftCardPayment } from '@/api/gift-card.api';
import { getApiErrorMessage } from '@/api/client';
import { loginUrl } from '@/lib/utils';
import { GiftCardPayment } from '@/types/gift-card.types';

// What was typed, kept while a logged-out buyer goes to log in and comes back
const DRAFT_KEY = 'tq-giftcard-draft';

interface Draft {
  amount: string;
  occasion: Occasion;
  recipientName: string;
  recipientEmail: string;
  recipientPhone: string;
  message: string;
  sendMode: SendMode;
  sendDate: string;
}

const today = () => format(new Date(), 'yyyy-MM-dd');

export default function GiftCardForm() {
  const router = useRouter();
  const { user } = useSpa();

  const [amount, setAmount] = useState('');
  const [occasion, setOccasion] = useState<Occasion>(OCCASIONS[0]);
  const [recipientName, setRecipientName] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sendMode, setSendMode] = useState<SendMode>('now');
  const [sendDate, setSendDate] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [payment, setPayment] = useState<GiftCardPayment | null>(null);

  const createPayment = useMutation({ mutationFn: createGiftCardPayment });
  const confirmPayment = useMutation({ mutationFn: confirmGiftCardPayment });

  // Restore a draft saved before going to log in
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(DRAFT_KEY);
      if (!saved) return;
      const draft = JSON.parse(saved) as Partial<Draft>;
      if (draft.amount) setAmount(draft.amount);
      if (draft.occasion && OCCASIONS.includes(draft.occasion)) setOccasion(draft.occasion);
      if (draft.recipientName) setRecipientName(draft.recipientName);
      if (draft.recipientEmail) setRecipientEmail(draft.recipientEmail);
      if (draft.recipientPhone) setRecipientPhone(draft.recipientPhone);
      if (draft.message) setMessage(draft.message);
      if (draft.sendMode) setSendMode(draft.sendMode);
      if (draft.sendDate) setSendDate(draft.sendDate);
    } catch {
      // Storage unavailable or the draft is unreadable: start empty
    }
  }, []);

  // Editing a field clears its error
  const withClear =
    <T,>(setter: (value: T) => void, key: string) =>
    (value: T) => {
      setter(value);
      setErrors((prev) => {
        if (!prev[key]) return prev;
        const next = { ...prev };
        delete next[key];
        return next;
      });
    };

  // "Pay with Fonepay" (and "New QR"): check the details, then get a QR for them
  const handlePay = () => {
    if (!user) {
      try {
        const draft: Draft = { amount, occasion, recipientName, recipientEmail, recipientPhone, message, sendMode, sendDate };
        sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } catch {
        // Without storage the form just starts empty after login
      }
      router.push(loginUrl('/gift-cards'));
      return;
    }

    if (sendMode === 'later' && sendDate && sendDate <= today()) {
      setErrors({ sendOn: 'Choose a date after today, or pick "Send today".' });
      return;
    }

    let payload;
    try {
      payload = validateGiftCardPayload({
        amount,
        occasion,
        recipientName,
        recipientEmail,
        recipientMobile: recipientPhone,
        message,
        sendOn: sendMode === 'now' ? today() : sendDate,
      });
    } catch (error) {
      // Show each problem under its own field
      if (error instanceof ServiceValidationError && error.issues.length > 0) {
        const fieldErrors: Record<string, string> = {};
        for (const issue of error.issues) fieldErrors[String(issue.path[0] ?? 'form')] ??= issue.message;
        setErrors(fieldErrors);
      } else {
        setErrors({ form: error instanceof Error ? error.message : 'Please check the form fields.' });
      }
      return;
    }

    setErrors({});
    confirmPayment.reset();
    createPayment.mutate(payload, { onSuccess: setPayment });
  };

  const handleConfirm = () =>
    confirmPayment.mutate(undefined, {
      onSuccess: () => {
        try {
          sessionStorage.removeItem(DRAFT_KEY);
        } catch {
          // ignore
        }
      },
    });

  // Back to editing: the open QR is dropped (a new one is made for the edited details)
  const handleChangeDetails = () => {
    setPayment(null);
    createPayment.reset();
    confirmPayment.reset();
  };

  const startOver = () => {
    setAmount('');
    setOccasion(OCCASIONS[0]);
    setRecipientName('');
    setRecipientEmail('');
    setRecipientPhone('');
    setMessage('');
    setSendMode('now');
    setSendDate('');
    setErrors({});
    setPayment(null);
    createPayment.reset();
    confirmPayment.reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmPayment.data) {
    return (
      <GiftCardSuccessView
        result={confirmPayment.data}
        message={message}
        senderName={user?.fullName || undefined}
        isToday={confirmPayment.data.sendOn <= today()}
        onBuyAnother={startOver}
      />
    );
  }

  const paymentError = confirmPayment.error ?? createPayment.error;
  const locked = Boolean(payment);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
      <GiftCardConfig
        amount={amount}
        setAmount={withClear(setAmount, 'amount')}
        occasion={occasion}
        setOccasion={withClear(setOccasion, 'occasion')}
        recipientName={recipientName}
        setRecipientName={withClear(setRecipientName, 'recipientName')}
        recipientEmail={recipientEmail}
        setRecipientEmail={withClear(setRecipientEmail, 'recipientEmail')}
        recipientPhone={recipientPhone}
        setRecipientPhone={withClear(setRecipientPhone, 'recipientMobile')}
        message={message}
        setMessage={withClear(setMessage, 'message')}
        errors={errors}
        locked={locked}
      />

      <GiftCardPreview
        amount={amount}
        occasion={occasion}
        recipientName={recipientName}
        message={message}
        senderName={user?.fullName || undefined}
        sendMode={sendMode}
        setSendMode={withClear(setSendMode, 'sendOn')}
        sendDate={sendDate}
        setSendDate={withClear(setSendDate, 'sendOn')}
        minSendDate={format(addDays(new Date(), 1), 'yyyy-MM-dd')}
        errors={errors}
        locked={locked}
        actions={
          <GiftCardPaymentPanel
            isLoggedIn={Boolean(user)}
            cardAmount={Number(amount) || 0}
            payment={payment}
            isCreating={createPayment.isPending}
            isConfirming={confirmPayment.isPending}
            error={
              errors.form ??
              (paymentError ? getApiErrorMessage(paymentError, 'Something went wrong. Please try again.') : undefined)
            }
            onPay={handlePay}
            onConfirm={handleConfirm}
            onChangeDetails={handleChangeDetails}
          />
        }
      />
    </div>
  );
}
