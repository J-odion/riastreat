import { useState, useRef } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { CategoryFilter } from "@/components/CategoryFilter";
import { ProductCard } from "@/components/ProductCard";
import { products, categories } from "@/lib/products";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const productsRef = useRef<HTMLDivElement>(null);

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const productCounts = categories.reduce((counts, category) => {
    if (category.id === "all") {
      counts[category.id] = products.length;
    } else {
      counts[category.id] = products.filter(p => p.category === category.id).length;
    }
    return counts;
  }, {} as Record<string, number>);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <Hero onExploreClick={scrollToProducts} />
      
      <main className="container mx-auto px-4 py-16" ref={productsRef}>
        <CategoryFilter 
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          productCounts={productCounts}
        />
        
        <div className="mt-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-3xl font-bold text-royal">
              {selectedCategory === "all" ? "All Products" : 
               categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <span className="text-muted-foreground">
              {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-muted-foreground">No products found in this category.</p>
            </div>
          )}
        </div>
      </main>
      
      <footer className="bg-secondary/50 border-t py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 royal-gradient rounded-full flex items-center justify-center">
              <span className="text-white text-sm">👑</span>
            </div>
            <span className="font-royal text-2xl text-royal">Royal Pastry</span>
          </div>
          <p className="text-muted-foreground font-body">
            Premium artisanal doughnuts crafted with royal precision
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            © 2024 Royal Pastry. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
