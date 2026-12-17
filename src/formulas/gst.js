/**
 * GST calculation module with add/remove modes and CGST/SGST split.
 */

export function calculateGST({ amount, gstRate, mode = 'add' }) {
  const amt = Number(amount);
  const rate = Number(gstRate);

  if (amt <= 0 || rate < 0) {
    return {
      baseAmount: 0,
      gstAmount: 0,
      totalAmount: 0,
      cgst: 0,
      sgst: 0,
    };
  }

  let baseAmount = 0;
  let gstAmount = 0;
  let totalAmount = 0;

  if (mode === 'add') {
    baseAmount = amt;
    gstAmount = amt * (rate / 100);
    totalAmount = baseAmount + gstAmount;
  } else {
    // remove GST
    totalAmount = amt;
    baseAmount = amt / (1 + rate / 100);
    gstAmount = totalAmount - baseAmount;
  }

  const cgst = gstAmount / 2;
  const sgst = gstAmount / 2;

  return {
    baseAmount: Math.round(baseAmount * 100) / 100,
    gstAmount: Math.round(gstAmount * 100) / 100,
    totalAmount: Math.round(totalAmount * 100) / 100,
    cgst: Math.round(cgst * 100) / 100,
    sgst: Math.round(sgst * 100) / 100,
  };
}
