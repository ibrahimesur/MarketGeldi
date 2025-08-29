import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Minus, Plus, ShoppingCart, X } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function CartModal() {
  const { isCartOpen, setCartOpen, setCheckoutOpen, sessionId } = useCartStore();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: cartItems = [], isLoading } = useQuery({
    queryKey: ["/api/cart", sessionId],
    queryFn: () => fetch(`/api/cart?sessionId=${sessionId}`).then(res => res.json()),
    enabled: !!sessionId && isCartOpen,
  });

  const updateQuantityMutation = useMutation({
    mutationFn: ({ id, quantity }: { id: string; quantity: number }) =>
      apiRequest("PATCH", `/api/cart/${id}`, { quantity }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", sessionId] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/cart/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", sessionId] });
      toast({
        title: "Ürün sepetten çıkarıldı",
      });
    },
  });

  const total = cartItems.reduce((sum: number, item: any) => 
    sum + (parseFloat(item.product.price) * item.quantity), 0
  );

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItemMutation.mutate(id);
    } else {
      updateQuantityMutation.mutate({ id, quantity: newQuantity });
    }
  };

  const handleProceedToCheckout = () => {
    if (cartItems.length === 0) {
      toast({
        title: "Sepetiniz boş",
        description: "Sipariş verebilmek için sepetinize ürün ekleyin",
        variant: "destructive",
      });
      return;
    }
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent className="w-full max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle>Sepetim</SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4">
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                  <div className="animate-pulse flex-1">
                    <div className="h-4 bg-muted-foreground/20 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-muted-foreground/20 rounded w-1/2 mb-1"></div>
                    <div className="h-3 bg-muted-foreground/20 rounded w-1/3"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : cartItems.length === 0 ? (
            <div className="text-center text-muted-foreground py-8" data-testid="text-empty-cart">
              <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
              <p>Sepetiniz boş</p>
              <p className="text-sm">Ürün eklemek için kategorilere göz atın</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item: any) => (
                <div 
                  key={item.id} 
                  className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  data-testid={`cart-item-${item.id}`}
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground" data-testid={`text-cart-item-name-${item.id}`}>
                      {item.product.name}
                    </h4>
                    <p className="text-sm text-muted-foreground" data-testid={`text-cart-item-unit-${item.id}`}>
                      {item.product.unit}
                    </p>
                    <p className="text-sm font-medium text-primary" data-testid={`text-cart-item-price-${item.id}`}>
                      {parseFloat(item.product.price).toFixed(2)} ₺
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 w-8 rounded-full p-0"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      data-testid={`button-decrease-quantity-${item.id}`}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium" data-testid={`text-quantity-${item.id}`}>
                      {item.quantity}
                    </span>
                    <Button
                      size="sm"
                      className="h-8 w-8 rounded-full p-0"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                      data-testid={`button-increase-quantity-${item.id}`}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-border pt-4 space-y-4">
            <div className="flex justify-between items-center text-lg font-semibold">
              <span>Toplam:</span>
              <span className="text-primary" data-testid="text-cart-total">
                {total.toFixed(2)} ₺
              </span>
            </div>
            <Button
              className="w-full bg-accent text-accent-foreground py-3"
              onClick={handleProceedToCheckout}
              data-testid="button-proceed-to-checkout"
            >
              Sipariş Ver
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
