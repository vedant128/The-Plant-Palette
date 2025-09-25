import { useState } from "react";
import { Header } from "@/components/Header";
import { ShopHero } from "@/components/ShopHero";
import { ShopFilters } from "@/components/ShopFilters";
import { ProductCard } from "@/components/ProductCard";

const allProducts = [
  {
    id: "1",
    name: "Desert Bloom",
    category: "Indoor Plants",
    price: 70.00,
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=400&h=400&fit=crop",
    rating: 4,
    popularity: 5,
    latest: false
  },
  {
    id: "2",
    name: "Golden Glow",
    category: "Indoor Plants", 
    price: 85.00,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop",
    rating: 5,
    popularity: 8,
    latest: true
  },
  {
    id: "3",
    name: "Silver Mist",
    category: "Indoor Plants",
    price: 92.00,
    image: "https://images.unsplash.com/photo-1463320726281-696a485928c7?w=400&h=400&fit=crop",
    rating: 4,
    popularity: 6,
    latest: false
  },
  {
    id: "4",
    name: "Tropical Breeze",
    category: "Indoor Plants",
    price: 80.00,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop",
    rating: 4,
    popularity: 9,
    latest: false
  },
  {
    id: "5",
    name: "Zen Bamboo Grove", 
    category: "Indoor Plants",
    price: 90.00,
    image: "https://images.unsplash.com/photo-1509423350716-97f2360af867?w=400&h=400&fit=crop",
    rating: 5,
    popularity: 7,
    latest: true
  },
  {
    id: "6",
    name: "Emerald Forest",
    category: "Indoor Plants",
    price: 75.00,
    image: "https://images.unsplash.com/photo-1505773528103-c8ecb90fd36d?w=400&h=400&fit=crop",
    rating: 4,
    popularity: 4,
    latest: false
  }
];

export default function Shop() {
  const [products, setProducts] = useState(allProducts);

  const handleSortChange = (sortValue: string) => {
    let sortedProducts = [...allProducts];
    
    switch (sortValue) {
      case "popularity":
        sortedProducts.sort((a, b) => b.popularity - a.popularity);
        break;
      case "rating":
        sortedProducts.sort((a, b) => b.rating - a.rating);
        break;
      case "latest":
        sortedProducts.sort((a, b) => (b.latest ? 1 : 0) - (a.latest ? 1 : 0));
        break;
      case "price-low":
        sortedProducts.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        sortedProducts.sort((a, b) => b.price - a.price);
        break;
      default:
        // Keep original order
        break;
    }
    
    setProducts(sortedProducts);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <ShopHero />
        
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ShopFilters 
              totalResults={products.length}
              onSortChange={handleSortChange}
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
