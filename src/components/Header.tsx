import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ShoppingCart, Crown } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { CartSheet } from "./CartSheet";

export const Header = () => {
  const { getTotalItems } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 overflow-hidden animate-spin royal-gradient rounded-full flex items-center justify-center">
              <img src="riastreat.jpg" />
            </div>
            <div>
              <h1 className="font-royal text-3xl text-royal">Ria's Treat</h1>
              <p className="text-sm text-muted-foreground font-body">Taste of luxury in every bite.</p>
            </div>
          </div>

          {/* Cart Button */}
          <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="lg" className="relative">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Cart
                {getTotalItems() > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center gold-gradient text-royal-dark text-xs">
                    {getTotalItems()}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent className="w-full sm:max-w-lg">
              <SheetHeader>
                <SheetTitle className="font-display text-2xl text-royal">Your Cart</SheetTitle>
              </SheetHeader>
              <CartSheet onClose={() => setIsCartOpen(false)} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};