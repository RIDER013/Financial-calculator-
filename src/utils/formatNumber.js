/**
 * Format numbers according to Indian numbering system (e.g. 12,34,567) or International (1,234,567).
 * Also provides short scale representation (11.59 L, 2.1 Cr, etc.).
 */

export function formatCurrency(amount, currencySymbol = '₹', formatType = 'indian') {
  if (isNaN(amount) || amount === null) return `${currencySymbol}0`;
  const rounded = Math.round(Number(amount));
  const formattedNum = formatNumber(rounded, formatType);
  return `${currencySymbol}${formattedNum}`;
}

export function formatNumber(num, formatType = 'indian') {
  if (isNaN(num) || num === null) return '0';
  const n = Math.round(Number(num));
  const str = Math.abs(n).toString();
  const sign = n < 0 ? '-' : '';

  if (formatType === 'international') {
    return sign + str.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  // Indian numbering system: 12,34,567
  if (str.length <= 3) {
    return sign + str;
  }
  const lastThree = str.slice(-3);
  const otherDigits = str.slice(0, -3);
  const formattedOther = otherDigits.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return sign + formattedOther + ',' + lastThree;
}

export function formatShort(num) {
  if (isNaN(num) || num === null) return '0';
  const n = Number(num);
  const abs = Math.abs(n);
  const sign = n < 0 ? '-' : '';

  if (abs >= 10000000) {
    return `${sign}${(abs / 10000000).toFixed(2)} Cr`;
  } else if (abs >= 100000) {
    return `${sign}${(abs / 100000).toFixed(2)} L`;
  } else if (abs >= 1000) {
    return `${sign}${(abs / 1000).toFixed(1)} K`;
  }
  return `${sign}${abs.toFixed(0)}`;
}
