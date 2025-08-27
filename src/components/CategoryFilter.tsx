import { Button } from "@/components/ui/button";
import { categories } from "@/lib/products";
import { Badge } from "@/components/ui/badge";

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  productCounts: Record<string, number>;
}

export const CategoryFilter = ({ 
  selectedCategory, 
  onCategoryChange, 
  productCounts 
}: CategoryFilterProps) => {
  return (
    <div className="space-y-4">
      <h2 className="font-display text-2xl font-bold text-royal">Categories</h2>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            onClick={() => onCategoryChange(category.id)}
            className={`relative ${
              selectedCategory === category.id
                ? "royal-gradient text-white hover:opacity-90"
                : "hover:bg-secondary"
            }`}
          >
            <span className="mr-2">{category.icon}</span>
            {category.name}
            <Badge 
              variant="secondary" 
              className="ml-2 text-xs bg-gold/20 text-gold-dark"
            >
              {productCounts[category.id] || 0}
            </Badge>
          </Button>
        ))}
      </div>
    </div>
  );
};