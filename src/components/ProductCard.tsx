import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  rating: number;
}

export const ProductCard = ({ name, category, price, image, rating }: ProductCardProps) => {
  return (
    <Card className="group bg-gradient-card border-border/50 shadow-soft hover:shadow-medium transition-all duration-300 overflow-hidden">
      <div className="relative overflow-hidden">
        <img 
          src={image} 
          alt={name}
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
        <Button 
          size="sm" 
          variant="hero"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </div>
      
      <CardContent className="p-4">
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-3 h-3 ${i < rating ? 'text-accent fill-accent' : 'text-muted-foreground'}`} 
            />
          ))}
          <span className="text-xs text-muted-foreground ml-1">({rating})</span>
        </div>
        
        <h3 className="font-semibold text-foreground mb-1 hover:text-primary transition-colors cursor-pointer">
          {name}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-2">{category}</p>
        
        <p className="text-lg font-bold text-primary">
          ${price.toFixed(2)}
        </p>
      </CardContent>
    </Card>
  );
};