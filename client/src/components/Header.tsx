import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingBasket, ShoppingCart, MapPin, Search } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useQuery } from "@tanstack/react-query";

interface HeaderProps {
  onSearch: (query: string) => void;
  searchQuery: string;
}

export default function Header({ onSearch, searchQuery }: HeaderProps) {
  const { setCartOpen, sessionId } = useCartStore();
  
  const { data: cartItems = [] } = useQuery({
    queryKey: ["/api/cart", sessionId],
    queryFn: () => fetch(`/api/cart?sessionId=${sessionId}`).then(res => res.json()),
    enabled: !!sessionId,
  });

  const itemCount = cartItems.reduce((sum: number, item: any) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 bg-background border-b border-border z-40 shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <ShoppingBasket className="text-primary-foreground text-sm" />
            </div>
            <h1 className="text-xl font-bold text-primary">GetirMarket</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
              <MapPin className="text-primary h-4 w-4" />
              <span>Beşiktaş, İstanbul</span>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              className="relative p-2"
              onClick={() => setCartOpen(true)}
              data-testid="button-open-cart"
            >
              <ShoppingCart className="text-primary h-5 w-5" />
              {itemCount > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs h-5 w-5 flex items-center justify-center p-0 animate-bounce"
                  data-testid="badge-cart-count"
                >
                  {itemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
        
        <div className="mt-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Ürün ara..."
              className="pl-10 pr-4 py-3 bg-muted/30 focus:ring-2 focus:ring-ring focus:border-primary"
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              data-testid="input-search"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
