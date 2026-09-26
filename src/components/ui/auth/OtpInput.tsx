"use client";

import React, { useState, useRef, KeyboardEvent } from "react";

interface OtpInputProps {
  length?: number;
  value?: string;
  onChange?: (otp: string) => void;
  onComplete?: (otp: string) => void;
  disabled?: boolean;
}

export default function OtpInput({
  length = 6,
  value: controlledValue,
  onChange,
  onComplete,
  disabled = false,
}: OtpInputProps) {
  const [internalOtp, setInternalOtp] = useState<string[]>(Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Calculate current array representation from controlled value or internal state
  const currentOtpArray = controlledValue !== undefined
    ? Array.from({ length }, (_, i) => controlledValue[i] || "")
    : internalOtp;

  const updateOtp = (newOtp: string[], targetFocusIndex?: number) => {
    if (controlledValue === undefined) {
      setInternalOtp(newOtp);
    }
    const joined = newOtp.join("");
    onChange?.(joined);

    if (targetFocusIndex !== undefined && targetFocusIndex >= 0 && targetFocusIndex < length) {
      inputRefs.current[targetFocusIndex]?.focus();
    }

    if (onComplete && newOtp.every((v) => v !== "" && v !== undefined)) {
      onComplete(joined);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    if (disabled) return;
    const val = e.target.value;
    if (isNaN(Number(val))) return;

    const newOtp = [...currentOtpArray];
    newOtp[index] = val.substring(val.length - 1);
    const nextIndex = val ? index + 1 : index;
    updateOtp(newOtp, nextIndex);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (disabled) return;
    if (e.key === "Backspace") {
      if (!currentOtpArray[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      } else {
        const newOtp = [...currentOtpArray];
        newOtp[index] = "";
        updateOtp(newOtp);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").slice(0, length);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...currentOtpArray];
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    const nextIndex = Math.min(pastedData.length, length - 1);
    updateOtp(newOtp, nextIndex);
  };

  return (
    <div className="flex gap-2 sm:gap-3 justify-center w-full max-w-[380px]">
      {currentOtpArray.map((digit, index) => (
        <input
          key={index}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d{1}"
          maxLength={1}
          value={digit}
          disabled={disabled}
          ref={(el) => {
            inputRefs.current[index] = el;
          }}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          className="w-[48px] h-[54px] sm:w-[54px] sm:h-14 text-center text-xl font-bold bg-white border border-gray-300 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-all text-gray-900 disabled:opacity-50"
        />
      ))}
    </div>
  );
}
