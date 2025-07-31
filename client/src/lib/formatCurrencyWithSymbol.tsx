import React from 'react';
import RiyalSymbol from '@/components/RiyalSymbol';

// Format currency with official Saudi Riyal symbol positioned on the left
export function formatCurrencyWithSymbol(amount: number, size: "sm" | "md" | "lg" = "sm") {
  const formattedAmount = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

  // Return JSX element with official riyal symbol on the left
  return (
    <div className="flex items-center gap-1">
      <RiyalSymbol size={size} />
      <span>{formattedAmount}</span>
    </div>
  );
}