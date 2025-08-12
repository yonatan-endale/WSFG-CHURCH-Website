'use client';
import { useState } from "react";

interface BankCardProps {
  bankName: string;
  accountNumber: string;
  logoText: string;
}

export function BankCard({ bankName, accountNumber, logoText }: BankCardProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  return (
    <div className="bg-card/80 rounded-xl p-4 border border-primary/30 hover:shadow-md hover:border-primary/50 transition-all duration-200">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-sm">
          {logoText}
        </div>
        <div className="flex-1">
          <div className="font-semibold text-gray-800 text-sm">{bankName}</div>
          <div className="text-xs text-primary">Account Number</div>
        </div>
      </div>
      
      <div className="relative">
        <code className="w-full bg-primary/5 px-3 py-2 pr-10 rounded-lg text-sm font-mono text-foreground border border-primary/30 block">
          {accountNumber}
        </code>
        <button
          onClick={() => copyToClipboard(accountNumber)}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 text-primary hover:opacity-80 hover:bg-primary/10 rounded-sm transition-colors duration-200"
          title="Copy account number"
        >
          {copied ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
