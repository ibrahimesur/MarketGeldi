import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { MapPin, CreditCard, Banknote, X } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function CheckoutModal() {
  const { isCheckoutOpen, setCheckoutOpen, setCartOpen, sessionId } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState("card");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: cartItems = [] } = useQuery({
    queryKey: ["/api/cart", sessionId],
    queryFn: () => fetch(`/api/cart?sessionId=${sessionId}`).then(res => res.json()),
    enabled: !!sessionId && isCheckoutOpen,
  });

  const createOrderMutation = useMutation({
    mutationFn: (orderData: any) => apiRequest("POST", "/api/orders", orderData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", sessionId] });
      toast({
        title: "Siparişiniz alındı!",
        description: "Tahmini teslimat süresi: 15-20 dakika",
      });
      setCheckoutOpen(false);
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Sipariş işlemi sırasında bir hata oluştu",
        variant: "destructive",
      });
    },
  });

  const subtotal = cartItems.reduce((sum: number, item: any) => 
    sum + (parseFloat(item.product.price) * item.quantity), 0
  );
  const deliveryFee = 0; // Free delivery
  const total = subtotal + deliveryFee;

  const handleConfirmOrder = () => {
    const orderData = {
      orderData: {
        customerName: "Ahmet Yılmaz",
        customerPhone: "+90 555 123 45 67",
        customerAddress: "Beşiktaş Mh. Barbaros Bulvarı No:15 Daire:4",
        customerDistrict: "Beşiktaş, İstanbul",
        paymentMethod,
        subtotal: subtotal.toString(),
        total: total.toString(),
        status: "pending",
      },
      cartItems,
      sessionId,
    };

    createOrderMutation.mutate(orderData);
  };

  const handleBackToCart = () => {
    setCheckoutOpen(false);
    setCartOpen(true);
  };

  return (
    <Dialog open={isCheckoutOpen} onOpenChange={setCheckoutOpen}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Sipariş Özeti</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Delivery Address */}
          <div>
            <h3 className="font-medium text-foreground mb-3">Teslimat Adresi</h3>
            <div className="bg-muted p-4 rounded-lg">
              <div className="flex items-start space-x-3">
                <MapPin className="text-primary mt-1 h-4 w-4" />
                <div>
                  <p className="font-medium" data-testid="text-customer-name">Ahmet Yılmaz</p>
                  <p className="text-sm text-muted-foreground" data-testid="text-customer-address">
                    Beşiktaş Mh. Barbaros Bulvarı No:15 Daire:4
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid="text-customer-district">
                    Beşiktaş, İstanbul
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid="text-customer-phone">
                    +90 555 123 45 67
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="font-medium text-foreground mb-3">Sipariş Detayları</h3>
            <div className="space-y-3">
              {cartItems.map((item: any) => (
                <div 
                  key={item.id} 
                  className="flex justify-between items-center py-2"
                  data-testid={`checkout-item-${item.id}`}
                >
                  <div>
                    <span className="font-medium" data-testid={`text-checkout-item-name-${item.id}`}>
                      {item.quantity}x {item.product.name}
                    </span>
                    <span className="text-sm text-muted-foreground block" data-testid={`text-checkout-item-unit-${item.id}`}>
                      {item.product.unit}
                    </span>
                  </div>
                  <span className="font-medium" data-testid={`text-checkout-item-total-${item.id}`}>
                    {(parseFloat(item.product.price) * item.quantity).toFixed(2)} ₺
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="font-medium text-foreground mb-3">Ödeme Yöntemi</h3>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="card" id="card" data-testid="radio-payment-card" />
                <Label htmlFor="card" className="flex items-center space-x-2 cursor-pointer">
                  <CreditCard className="text-primary h-4 w-4" />
                  <span>Kredi Kartı</span>
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="cash" id="cash" data-testid="radio-payment-cash" />
                <Label htmlFor="cash" className="flex items-center space-x-2 cursor-pointer">
                  <Banknote className="text-primary h-4 w-4" />
                  <span>Kapıda Nakit Ödeme</span>
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Order Summary */}
          <div className="bg-muted p-4 rounded-lg">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span>Ara Toplam:</span>
                <span data-testid="text-subtotal">{subtotal.toFixed(2)} ₺</span>
              </div>
              <div className="flex justify-between">
                <span>Teslimat Ücreti:</span>
                <span className="text-accent font-medium" data-testid="text-delivery-fee">Ücretsiz</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Toplam:</span>
                <span className="text-primary" data-testid="text-order-total">{total.toFixed(2)} ₺</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              variant="outline"
              className="flex-1"
              onClick={handleBackToCart}
              data-testid="button-back-to-cart"
            >
              Sepete Dön
            </Button>
            <Button
              className="flex-1 bg-accent text-accent-foreground"
              onClick={handleConfirmOrder}
              disabled={createOrderMutation.isPending}
              data-testid="button-confirm-order"
            >
              {createOrderMutation.isPending ? "İşleniyor..." : "Siparişi Onayla"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
