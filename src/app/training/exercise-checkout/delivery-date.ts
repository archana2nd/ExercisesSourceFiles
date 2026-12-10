const PREMIUM_DAYS = 2;
const STANDARD_DAYS = 5;

// Premium delivery takes 2 days, every other delivery method 5 days
export function estimateDeliveryDate(deliveryModeCode: string | undefined, from = new Date()): Date | undefined {
  if (!deliveryModeCode) {
    return undefined;
  }
  const days = deliveryModeCode.includes('premium') ? PREMIUM_DAYS : STANDARD_DAYS;
  const date = new Date(from);
  date.setDate(date.getDate() + days);
  return date;
}
