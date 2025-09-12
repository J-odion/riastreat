export const PAYSTACK_CONFIG = {
  publicKey: "pk_live_4bf6efec9b25eb294cd4747638785052d49cdbe0",
  
  channels: ["card", "bank", "ussd", "qr", "mobile_money", "bank_transfer"],
  
  currency: "NGN" as const,
};

export const generatePaymentReference = () => {
  return `Rias-Treat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const priceToKobo = (nairaAmount: number): number => {
  return Math.round(nairaAmount * 100);
};

export const formatReference = (reference: string): string => {
  return reference.toUpperCase();
};