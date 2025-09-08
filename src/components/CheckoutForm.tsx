import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/products";
import { usePaystackPayment } from "react-paystack";
import { useToast } from "@/hooks/use-toast";
import { PAYSTACK_CONFIG, generatePaymentReference, priceToKobo } from "@/lib/paystack";
import { Crown, Mail, Phone, MapPin, User } from "lucide-react";

interface CheckoutFormProps {
  onBack: () => void;
}

export const CheckoutForm = ({ onBack }: CheckoutFormProps) => {
  const { items, getTotalPrice, clearCart } = useCart();
  const { toast } = useToast();
  
  const [customerInfo, setCustomerInfo] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const config = {
    reference: generatePaymentReference(),
    email: customerInfo.email,
    amount: priceToKobo(getTotalPrice()),
    publicKey: PAYSTACK_CONFIG.publicKey,
    currency: PAYSTACK_CONFIG.currency,
    channels: PAYSTACK_CONFIG.channels,
    metadata: {
      custom_fields: [
        {
          display_name: "Customer Name",
          variable_name: "customer_name",
          value: `${customerInfo.firstName} ${customerInfo.lastName}`,
        },
        {
          display_name: "Phone Number",
          variable_name: "phone_number",
          value: customerInfo.phone,
        },
        {
          display_name: "Delivery Address",
          variable_name: "delivery_address",
          value: customerInfo.address,
        },
        {
          display_name: "Items",
          variable_name: "items",
          value: items.map(item => `${item.name} (${item.quantity}x)`).join(", "),
        },
      ],
    },
  };

  console.log('Paystack Config:', config);
  const initializePayment = usePaystackPayment(config);

  const onSuccess = (reference: any) => {
    setIsProcessing(false);
    toast({
      title: "Payment Successful! 🎉",
      description: `Your order has been confirmed. Reference: ${reference.reference}`,
    });
    
    // Clear cart and redirect
    clearCart();
    console.log("Payment successful:", reference);
    
    // You can add logic here to save order details to a database
    // or send confirmation email
  };

  const onClose = () => {
    setIsProcessing(false);
    toast({
      title: "Payment Cancelled",
      description: "Your payment was cancelled. Your cart items are still saved.",
      variant: "destructive",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!customerInfo.email || !customerInfo.firstName || !customerInfo.lastName || !customerInfo.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (items.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items to your cart before checkout.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    initializePayment({ onSuccess, onClose });
  };

  const handleInputChange = (field: string, value: string) => {
    setCustomerInfo(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Order Summary */}
      <Card className="shadow-elegant">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-display text-royal">
            <Crown className="h-5 w-5" />
            Order Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between items-center py-2 border-b border-border/50">
              <div>
                <span className="font-medium">{item.name}</span>
                <span className="text-muted-foreground ml-2">×{item.quantity}</span>
              </div>
              <span className="font-semibold text-gold">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
          <div className="flex justify-between items-center pt-3 border-t-2 border-gold/20">
            <span className="font-display text-xl font-bold">Total:</span>
            <span className="font-display text-2xl font-bold text-gold">
              {formatPrice(getTotalPrice())}
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Customer Information Form */}
      <Card className="shadow-elegant">
        <CardHeader>
          <CardTitle className="font-display text-royal">Delivery Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  First Name *
                </Label>
                <Input
                  id="firstName"
                  type="text"
                  value={customerInfo.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  placeholder="Enter your first name"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  type="text"
                  value={customerInfo.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  placeholder="Enter your last name"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email Address *
              </Label>
              <Input
                id="email"
                type="email"
                value={customerInfo.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter your email address"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                value={customerInfo.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="e.g., +234 801 234 5678"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Delivery Address (Optional)
              </Label>
              <Input
                id="address"
                type="text"
                value={customerInfo.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                placeholder="Enter your delivery address"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
                className="flex-1"
                disabled={isProcessing}
              >
                Back to Cart
              </Button>
              <Button
                type="submit"
                className="flex-1 gold-gradient text-royal-dark hover:opacity-90 transition-opacity"
                disabled={isProcessing}
              >
                {isProcessing ? "Processing..." : `Pay ${formatPrice(getTotalPrice())}`}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Payment Info */}
      <Card className="bg-secondary/50 shadow-elegant">
        <CardContent className="pt-6">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Secure payment powered by Paystack
            </p>
            <p className="text-xs text-muted-foreground">
              We accept cards, bank transfers, USSD, and mobile money
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};