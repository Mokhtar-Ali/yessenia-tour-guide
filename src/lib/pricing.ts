export const DEPOSIT_RATE = 0.2;

export type PriceBreakdown = {
  totalUsd: number;
  depositUsd: number;
  balanceUsd: number;
};

/**
 * Tour prices are per tour, not per person: the total is the same for 1 guest or a full group.
 * Amounts are rounded to whole cents so deposit + balance always equals the total.
 */
export function calculatePrice(priceUsd: number): PriceBreakdown {
  const totalCents = Math.round(priceUsd * 100);
  const depositCents = Math.round(totalCents * DEPOSIT_RATE);
  return {
    totalUsd: totalCents / 100,
    depositUsd: depositCents / 100,
    balanceUsd: (totalCents - depositCents) / 100,
  };
}

/** What the guest pays online: the 20% deposit, or the whole price. */
export type PayOption = "deposit" | "full";

export function amountDueNow(price: PriceBreakdown, option: PayOption): number {
  return option === "full" ? price.totalUsd : price.depositUsd;
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
}
