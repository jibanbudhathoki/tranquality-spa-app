'use client';

import React, { useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import AuthField from '@/components/account/AuthField';
import { changePasswordSchema } from '@/schemas/auth.schema';
import { getZodErrorMessage } from '@/schemas/utils.schema';
import { useChangePassword } from '@/hooks/use-auth';
import { getApiErrorMessage } from '@/api/client';

// Change the logged-in member's password (IMS ChangePassword)
export default function ChangePasswordForm() {
  const { mutate: changePassword, isPending } = useChangePassword();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordConfirmation, setNewPasswordConfirmation] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSavedMsg('');

    const parsed = changePasswordSchema.safeParse({ currentPassword, newPassword, newPasswordConfirmation });
    if (!parsed.success) {
      setErrorMsg(getZodErrorMessage(parsed.error));
      return;
    }

    changePassword(parsed.data, {
      onSuccess: () => {
        setCurrentPassword('');
        setNewPassword('');
        setNewPasswordConfirmation('');
        setSavedMsg('Your password has been changed.');
      },
      onError: (error) => setErrorMsg(getApiErrorMessage(error, 'Could not change your password. Please try again.')),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" id="change-password-form">
      <AuthField
        id="current-password"
        isRequired
        label="Current Password"
        icon={Lock}
        type="password"
        autoComplete="current-password"
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AuthField
          id="new-password"
          isRequired
          label="New Password"
          icon={Lock}
          type="password"
          autoComplete="new-password"
          placeholder="Min. 8 chars, mixed case, number & symbol"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <AuthField
          id="new-password-confirmation"
          isRequired
          label="Confirm New Password"
          icon={Lock}
          type="password"
          autoComplete="new-password"
          value={newPasswordConfirmation}
          onChange={(e) => setNewPasswordConfirmation(e.target.value)}
        />
      </div>

      {errorMsg && <p className="text-xs text-red-600 font-medium">{errorMsg}</p>}
      {savedMsg && (
        <p className="text-xs text-[#01652f] font-semibold flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" />
          {savedMsg}
        </p>
      )}

      <div className="flex justify-end pt-1">
        <Button
          variant="unstyled"
          size="auto"
          type="submit"
          disabled={isPending}
          className="w-full sm:w-auto px-8 bg-[#01652f] hover:bg-[#014e24] disabled:bg-neutral-300 text-white text-[14px] font-semibold h-[50px] rounded-[16px] transition cursor-pointer shadow-md active:scale-95"
        >
          {isPending ? 'Changing...' : 'Change Password'}
        </Button>
      </div>
    </form>
  );
}
