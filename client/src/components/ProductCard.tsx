import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCartStore } from "@/store/cartStore";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { sessionId } = useCartStore();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const addToCartMutation = useMutation({
    mutationFn: (productData: { productId: string; quantity: number; sessionId: string }) =>
      apiRequest("POST", "/api/cart", productData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", sessionId] });
      toast({
        title: "Ürün sepete eklendi",
        description: `${product.name} sepete eklendi`,
      });
    },
    onError: () => {
      toast({
        title: "Hata",
        description: "Ürün sepete eklenirken bir hata oluştu",
        variant: "destructive",
      });
    },
  });

  const handleAddToCart = () => {
    if (!sessionId) return;
    
    addToCartMutation.mutate({
      productId: product.id,
      quantity: 1,
      sessionId,
    });
  };

  return (
    <Card className="product-card hover:shadow-md transition-all duration-200 hover:-translate-y-1">
      <CardContent className="p-4">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-32 object-cover rounded-md mb-3"
          data-testid={`img-product-${product.id}`}
        />
        <h3 className="font-medium text-foreground mb-1" data-testid={`text-product-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-2" data-testid={`text-product-unit-${product.id}`}>
          {product.unit}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-bold text-primary" data-testid={`text-product-price-${product.id}`}>
            {parseFloat(product.price).toFixed(2)} ₺
          </span>
          <Button
            size="sm"
            className="bg-primary text-primary-foreground px-3 py-1 rounded-md"
            onClick={handleAddToCart}
            disabled={addToCartMutation.isPending}
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
