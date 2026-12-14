'use client';

import React from 'react';
import Link from 'next/link';

interface EnquiryConsentCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
  dark?: boolean;
  className?: string;
}

export default function EnquiryConsentCheckbox({
  checked,
  onChange,
  id,
  dark = false,
  className = '',
}: EnquiryConsentCheckboxProps) {
  const inputId = id || 'kpn-dnd-consent';

  return (
    <div className={`flex items-start gap-2.5 select-none ${className}`}>
      <input
        id={inputId}
        type="checkbox"
        required
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#f12131] focus:ring-[#f12131] cursor-pointer accent-[#f12131]"
      />
      <label
        htmlFor={inputId}
        className={`text-[11px] sm:text-xs leading-relaxed cursor-pointer ${
          dark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        I authorize KPN Promoters and its representatives to contact me with updates and notifications via Email, SMS, WhatsApp and Call. This will override the registry on{' '}
        <Link
          href="/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
          className={`font-semibold underline underline-offset-2 ${
            dark ? 'text-white hover:text-[#f12131]' : 'text-[#29247c] hover:text-[#f12131]'
          }`}
        >
          DND / NDNC
        </Link>
        .
      </label>
    </div>
  );
}
