import { useState, useEffect } from "react";
import Header from "@/components/Header";
import CategoryTabs from "@/components/CategoryTabs";
import ProductGrid from "@/components/ProductGrid";
import CartModal from "@/components/CartModal";
import CheckoutModal from "@/components/CheckoutModal";
import FloatingCart from "@/components/FloatingCart";
import { useCartStore } from "@/store/cartStore";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { sessionId, generateSessionId } = useCartStore();

  useEffect(() => {
    if (!sessionId) {
      generateSessionId();
    }
  }, [sessionId, generateSessionId]);

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={setSearchQuery} searchQuery={searchQuery} />
      <CategoryTabs selectedCategory={selectedCategory} onCategoryChange={setSelectedCategory} />
      
      <main className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-2">Hızlı Alışveriş</h2>
          <p className="text-muted-foreground">İhtiyacınız olan ürünleri dakikalar içinde kapınıza getiriyoruz</p>
        </div>

        <ProductGrid selectedCategory={selectedCategory} searchQuery={searchQuery} />
      </main>

      <FloatingCart />
      <CartModal />
      <CheckoutModal />
    </div>
  );
}
