/**
 * Format currency with the Saudi Riyal symbol
 * This function combines currency formatting with the SAR symbol
 * @param amount - The amount to format
 * @param size - Optional size parameter (for backward compatibility, currently unused)
 */
export function formatCurrencyWithSymbol(amount: number, size?: string): string {
  // Format the number with English locale (Western numerals)
  const formattedNumber = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
  
  // Return just the number - symbol will be added separately via RiyalSymbol component
  return formattedNumber;
}

/**
 * Alternative function that returns just the formatted amount without symbol
 * for use with the RiyalSymbol component
 */
export function formatCurrencyAmount(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}