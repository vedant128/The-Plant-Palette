import { ProductCard } from "./ProductCard";

const products = [
  {
    id: "1",
    name: "Tropical Breeze",
    category: "Indoor Plants",
    price: 80.00,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop",
    rating: 4
  },
  {
    id: "2", 
    name: "Zen Bamboo Grove",
    category: "Indoor Plants",
    price: 90.00,
    image: "https://images.unsplash.com/photo-1463320726281-696a485928c7?w=400&h=400&fit=crop",
    rating: 5
  },
  {
    id: "3",
    name: "Monstera Deliciosa",
    category: "Indoor Plants", 
    price: 65.00,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
    rating: 4
  },
  {
    id: "4",
    name: "Snake Plant Sanctuary",
    category: "Indoor Plants",
    price: 45.00, 
    image: "https://images.unsplash.com/photo-1509423350716-97f2360af867?w=400&h=400&fit=crop",
    rating: 5
  },
  {
    id: "5",
    name: "Fiddle Leaf Fig",
    category: "Indoor Plants",
    price: 120.00,
    image: "https://images.unsplash.com/photo-1505773528103-c8ecb90fd36d?w=400&h=400&fit=crop", 
    rating: 4
  },
  {
    id: "6",
    name: "Peace Lily Oasis",
    category: "Indoor Plants",
    price: 55.00,
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=400&fit=crop",
    rating: 5
  }
];

export const TrendingProducts = () => {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Trending Products
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular plants that bring life and beauty to any space
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};