import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useQuery } from "@tanstack/react-query";

export default function FloatingCart() {
  const { setCartOpen, sessionId } = useCartStore();
  
  const { data: cartItems = [] } = useQuery({
    queryKey: ["/api/cart", sessionId],
    queryFn: () => fetch(`/api/cart?sessionId=${sessionId}`).then(res => res.json()),
    enabled: !!sessionId,
  });

  const itemCount = cartItems.reduce((sum: number, item: any) => sum + item.quantity, 0);

  if (itemCount === 0) return null;

  return (
    <div className="fixed bottom-20 right-4 z-50">
      <Button
        className="bg-primary text-primary-foreground p-4 rounded-full shadow-lg relative"
        onClick={() => setCartOpen(true)}
        data-testid="button-floating-cart"
      >
        <ShoppingCart className="h-6 w-6" />
        <Badge 
          className="absolute -top-2 -right-2 bg-accent text-accent-foreground h-6 w-6 flex items-center justify-center p-0"
          data-testid="badge-floating-cart-count"
        >
          {itemCount}
        </Badge>
      </Button>
    </div>
  );
}
