import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/hooks/useCart";
import { formatPrice } from "@/lib/products";
import { Minus, Plus, Trash2, CreditCard, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { CheckoutForm } from "./CheckoutForm";

interface CartSheetProps {
  onClose: () => void;
}

export const CartSheet = ({ onClose }: CartSheetProps) => {
  const { items, updateQuantity, removeFromCart, clearCart, getTotalPrice } = useCart();
  const { toast } = useToast();
  const [showCheckout, setShowCheckout] = useState(false);

  const handleCheckout = () => {
    if (items.length === 0) {
      toast({
        title: "Cart is empty",
        description: "Please add some items to your cart before checkout.",
        variant: "destructive",
      });
      return;
    }

    setShowCheckout(true);
  };

  // Show checkout form
  if (showCheckout) {
    return <CheckoutForm onBack={() => setShowCheckout(false)} />;
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center">
        <div className="w-24 h-24 royal-gradient rounded-full flex items-center justify-center mb-4">
          <CreditCard className="h-12 w-12 text-white" />
        </div>
        <h3 className="font-display text-xl text-royal mb-2">Your cart is empty</h3>
        <p className="text-muted-foreground mb-4">Add some delicious doughnuts to get started!</p>
        <Button onClick={onClose} className="royal-gradient text-white">
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto space-y-4 mt-6">
        {items.map((item) => (
          <Card key={item.id} className="shadow-elegant">
            <CardContent className="p-4">
              <div className="flex gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-lg object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=400&fit=crop";
                  }}
                />
                <div className="flex-1">
                  <h4 className="font-display font-semibold text-sm">{item.name}</h4>
                  <p className="text-gold font-semibold">{formatPrice(item.price)}</p>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive ml-2"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="border-t pt-4 mt-4 space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-display text-xl">Total:</span>
          <span className="font-display text-2xl font-bold text-gold">
            {formatPrice(getTotalPrice())}
          </span>
        </div>
        
        <Separator />
        
        <div className="space-y-2">
          <Button 
            onClick={handleCheckout}
            className="w-full gold-gradient text-royal-dark hover:opacity-90 transition-opacity text-lg font-semibold"
            size="lg"
          >
            <CreditCard className="h-5 w-5 mr-2" />
            Proceed to Checkout
          </Button>
          <Button 
            variant="outline" 
            onClick={clearCart}
            className="w-full"
          >
            Clear Cart
          </Button>
        </div>
      </div>
    </div>
  );
};