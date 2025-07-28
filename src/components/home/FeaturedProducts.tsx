import { Button } from "@/components/ui/button";
import ProductCard from "@/components/products/ProductCard";
import { ArrowRight } from "lucide-react";
import runningShoes from "@/assets/products/running-shoes.jpg";
import dumbbells from "@/assets/products/dumbbells.jpg";
import yogaMat from "@/assets/products/yoga-mat.jpg";
import resistanceBands from "@/assets/products/resistance-bands.jpg";

const FeaturedProducts = () => {
  const featuredProducts = [
    {
      id: "1",
      name: "Pro Runner X1 Athletic Shoes",
      price: 89.99,
      originalPrice: 119.99,
      image: runningShoes,
      rating: 4.8,
      reviewCount: 234,
      badge: "Best Seller",
      isOnSale: true,
    },
    {
      id: "2",
      name: "Adjustable Dumbbell Set (20-50lbs)",
      price: 299.99,
      originalPrice: 399.99,
      image: dumbbells,
      rating: 4.9,
      reviewCount: 156,
      badge: "Editor's Choice",
      isOnSale: true,
    },
    {
      id: "3",
      name: "Premium Eco-Friendly Yoga Mat",
      price: 49.99,
      image: yogaMat,
      rating: 4.7,
      reviewCount: 98,
      badge: "New Arrival",
    },
    {
      id: "4",
      name: "Resistance Bands Set with Handles",
      price: 24.99,
      originalPrice: 39.99,
      image: resistanceBands,
      rating: 4.6,
      reviewCount: 187,
      isOnSale: true,
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured 
            <span className="bg-gradient-primary bg-clip-text text-transparent"> Products</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular sports equipment and fitness gear, 
            handpicked by our experts and loved by athletes worldwide.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              className="hover:shadow-glow"
            />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button variant="outline-primary" size="lg" className="group">
            View All Products
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;