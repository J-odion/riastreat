import { Button } from "@/components/ui/button";
import { ArrowDown, Crown, Star } from "lucide-react";

interface HeroProps {
  onExploreClick: () => void;
}

export const Hero = ({ onExploreClick }: HeroProps) => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden elegant-gradient">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 royal-gradient rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 gold-gradient rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-royal/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="animate-slide-in">
          {/* Crown Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 royal-gradient rounded-full mb-6 animate-royal-pulse">
            <Crown className="h-10 w-10 text-white" />
          </div>

          {/* Main Heading */}
          <h1 className="font-royal text-6xl md:text-8xl lg:text-9xl text-royal mb-4">
            Ria's Treat
          </h1>
          
          {/* Subheading */}
          <h2 className="font-display text-2xl md:text-4xl text-gold font-bold mb-6">
            Artisanal Doughnuts Fit for Royalty
          </h2>
          
          {/* Description */}
          <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Indulge in our exquisite collection of handcrafted doughnuts, made with the finest ingredients 
            and royal attention to detail. Each bite is a celebration of taste and elegance.
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-6 mb-10">
            {[
              { icon: Star, text: "Premium Quality" },
              { icon: Crown, text: "Royal Recipes" },
              { icon: Star, text: "Fresh Daily" }
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-royal">
                <feature.icon className="h-5 w-5" />
                <span className="font-display font-semibold">{feature.text}</span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <Button
            onClick={onExploreClick}
            size="lg"
            className="gold-gradient text-royal-dark hover:opacity-90 transition-all duration-300 text-lg px-8 py-6 shadow-gold animate-royal-pulse"
          >
            Explore Our Collection
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-royal rounded-full flex justify-center">
          <div className="w-1 h-3 bg-royal rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};