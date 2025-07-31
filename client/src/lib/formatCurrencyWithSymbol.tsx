// Simple function to format currency with riyal symbol positioned on the left
export function formatCurrencyWithSymbol(amount: number, size: "sm" | "md" | "lg" = "sm") {
  const formattedAmount = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

  // Return formatted string with riyal symbol on the left
  return `﷼ ${formattedAmount}`;
}