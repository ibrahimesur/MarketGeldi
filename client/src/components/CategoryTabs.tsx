import { Button } from "@/components/ui/button";

interface CategoryTabsProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "all", name: "Tümü" },
  { id: "fruits", name: "Meyve & Sebze" },
  { id: "dairy", name: "Süt Ürünleri" },
  { id: "pantry", name: "Temel Gıda" },
  { id: "beverages", name: "İçecekler" },
  { id: "bakery", name: "Fırın" },
];

export default function CategoryTabs({ selectedCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <section className="bg-background border-b border-border">
      <div className="container mx-auto px-4 py-3">
        <div className="flex space-x-4 overflow-x-auto category-scroll">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              className={`flex-shrink-0 px-4 py-2 text-sm font-medium rounded-full ${
                selectedCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground border-border"
              }`}
              onClick={() => onCategoryChange(category.id)}
              data-testid={`button-category-${category.id}`}
            >
              {category.name}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
