export const CURRENCY_SYMBOL = {
  USD: "$",
};

/**
 * Converts an amount in cents to a formatted USD amount without a currency symbol.
 * Negative amounts are displayed as positive values.
 *
 * @param cents - A finite amount in cents, such as 1250 for $12.50.
 * @returns A string with thousands separators and two decimal places, such as "12.50".
 * @throws {Error} If cents is not a finite number.
 */
export const centsToDollar = (cents: number) => {
  if (!Number.isFinite(cents)) {
    throw new Error("Invalid amount");
  }

  return Math.abs(Number(cents) / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};
