// Paystack Configuration
// Replace with your actual Paystack keys

export const PAYSTACK_CONFIG = {
  // Test keys (replace with live keys for production)
  publicKey: "pk_test_a67567b3a4d1734325a2f9c2d56cfc260db0dc15",
  
  // Supported payment channels
  channels: ["card", "bank", "ussd", "qr", "mobile_money", "bank_transfer"],
  
  // Currency
  currency: "NGN" as const,
  
  // Test card details for testing (remove in production)
  testCards: {
    successful: {
      number: "4084084084084081",
      cvv: "408",
      expiry: "12/30",
      pin: "0000",
      otp: "123456"
    },
    declined: {
      number: "4084084084084081",
      cvv: "408", 
      expiry: "12/30",
      pin: "0001"
    }
  }
};

// Helper function to generate unique reference
export const generatePaymentReference = () => {
  return `royal-pastry-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Convert price to kobo (Paystack expects amount in kobo)
export const priceToKobo = (nairaAmount: number): number => {
  return Math.round(nairaAmount * 100);
};

// Format reference for display
export const formatReference = (reference: string): string => {
  return reference.toUpperCase();
};