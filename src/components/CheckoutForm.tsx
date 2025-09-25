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
import { Crown, Mail, Phone, MapPin, User, Truck, Store } from "lucide-react";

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

  const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "delivery">("pickup");
  const [agreeDeliveryFee, setAgreeDeliveryFee] = useState(false);
  const [agreeOrderId, setAgreeOrderId] = useState(false);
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
          display_name: "Delivery Option",
          variable_name: "delivery_option",
          value: deliveryMethod,
        },
        {
          display_name: "Delivery Address / Pickup Address",
          variable_name: "address",
          value:
            deliveryMethod === "pickup"
              ? "7 Kano Street, Area 1, Behind the Zoo"
              : customerInfo.address,
        },
        {
          display_name: "Items",
          variable_name: "items",
          value: items.map((item) => `${item.name} (${item.quantity}x)`).join(", "),
        },
      ],
    },
  };

  const initializePayment = usePaystackPayment(config);

  const onSuccess = (reference: any) => {
    setIsProcessing(false);
    toast({
      title: "Payment Successful! 🎉",
      description: `Your order has been confirmed. Reference: ${reference.reference}`,
    });
    clearCart();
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

    // Validate required fields
    if (!customerInfo.email || !customerInfo.firstName || !customerInfo.lastName || !customerInfo.phone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (deliveryMethod === "delivery" && !customerInfo.address) {
      toast({
        title: "Missing Address",
        description: "Please provide your delivery address.",
        variant: "destructive",
      });
      return;
    }

    if (deliveryMethod === "delivery" && (!agreeDeliveryFee || !agreeOrderId)) {
      toast({
        title: "Agreement Required",
        description: "Please agree to the delivery fee and order ID note before proceeding.",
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
    setCustomerInfo((prev) => ({ ...prev, [field]: value }));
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
          <CardTitle className="font-display text-royal">Customer & Delivery Information</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Customer Info */}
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

            {/* Delivery Method */}
            <div className="space-y-2">
              <Label className="font-semibold">Choose Delivery Method</Label>
              <div className="flex gap-4">
                <Button
                  type="button"
                  variant={deliveryMethod === "pickup" ? "default" : "outline"}
                  onClick={() => setDeliveryMethod("pickup")}
                  className="flex items-center gap-2"
                >
                  <Store className="h-4 w-4" /> Pick-Up
                </Button>
                <Button
                  type="button"
                  variant={deliveryMethod === "delivery" ? "default" : "outline"}
                  onClick={() => setDeliveryMethod("delivery")}
                  className="flex items-center gap-2"
                >
                  <Truck className="h-4 w-4" /> Delivery
                </Button>
              </div>
            </div>

            {/* Pickup Info */}
            {deliveryMethod === "pickup" && (
              <div className="p-4 rounded-md bg-muted/30 text-sm">
                <p className="font-medium">Pickup Address:</p>
                <p>7 Kano Street, Area 1, Behind the Zoo</p>
              </div>
            )}

            {/* Delivery Info */}
            {deliveryMethod === "delivery" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="address" className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Delivery Address *
                  </Label>
                  <Input
                    id="address"
                    type="text"
                    value={customerInfo.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    placeholder="Enter your delivery address"
                    required={deliveryMethod === "delivery"}
                  />
                </div>

                <div className="space-y-2 text-sm">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={agreeDeliveryFee}
                      onChange={(e) => setAgreeDeliveryFee(e.target.checked)}
                    />
                    You will pay delivery fees yourself.
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={agreeOrderId}
                      onChange={(e) => setAgreeOrderId(e.target.checked)}
                    />
                    Remember to keep your order ID safe.
                  </label>
                </div>
              </div>
            )}

            {/* Action Buttons */}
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
                disabled={
                  isProcessing ||
                  (deliveryMethod === "delivery" && (!agreeDeliveryFee || !agreeOrderId))
                }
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
