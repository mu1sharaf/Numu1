/**
 * Format currency with the Saudi Riyal symbol
 * This function combines currency formatting with the SAR symbol
 * @param amount - The amount to format
 * @param size - Optional size parameter (for backward compatibility, currently unused)
 */
export function formatCurrencyWithSymbol(amount: number, size?: string): string {
  // Format the number with Arabic locale
  const formattedNumber = new Intl.NumberFormat('ar-SA', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
  
  // Return with SAR symbol
  return `${formattedNumber} ر.س`;
}

/**
 * Alternative function that returns just the formatted amount without symbol
 * for use with the RiyalSymbol component
 */
export function formatCurrencyAmount(amount: number): string {
  return new Intl.NumberFormat('ar-SA', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}