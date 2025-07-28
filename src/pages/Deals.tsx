import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/products/ProductCard";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Timer, Flame, TrendingUp } from "lucide-react";
import runningShoes from "@/assets/products/running-shoes.jpg";
import dumbbells from "@/assets/products/dumbbells.jpg";
import yogaMat from "@/assets/products/yoga-mat.jpg";
import resistanceBands from "@/assets/products/resistance-bands.jpg";

const Deals = () => {
  const flashDeals = [
    {
      id: "1",
      name: "Pro Runner X1 Athletic Shoes",
      price: 59.99,
      originalPrice: 119.99,
      image: runningShoes,
      rating: 4.8,
      reviewCount: 234,
      badge: "50% OFF",
      isOnSale: true,
      timeLeft: "2h 15m"
    },
    {
      id: "2", 
      name: "Adjustable Dumbbell Set",
      price: 199.99,
      originalPrice: 399.99,
      image: dumbbells,
      rating: 4.9,
      reviewCount: 156,
      badge: "Flash Deal",
      isOnSale: true,
      timeLeft: "4h 32m"
    },
    {
      id: "3",
      name: "Premium Yoga Mat",
      price: 29.99,
      originalPrice: 49.99,
      image: yogaMat,
      rating: 4.7,
      reviewCount: 98,
      badge: "40% OFF",
      isOnSale: true,
      timeLeft: "1h 45m"
    },
    {
      id: "4",
      name: "Resistance Bands Set",
      price: 14.99,
      originalPrice: 39.99,
      image: resistanceBands,
      rating: 4.6,
      reviewCount: 187,
      badge: "62% OFF",
      isOnSale: true,
      timeLeft: "6h 12m"
    }
  ];

  const dailyDeals = [
    ...Array(8).fill(null).map((_, i) => ({
      id: `daily-${i + 1}`,
      name: `Sport Equipment Deal ${i + 1}`,
      price: Math.floor(Math.random() * 100) + 20,
      originalPrice: Math.floor(Math.random() * 200) + 80,
      image: [runningShoes, dumbbells, yogaMat, resistanceBands][i % 4],
      rating: 4.5 + Math.random() * 0.5,
      reviewCount: Math.floor(Math.random() * 200) + 50,
      badge: `${Math.floor(Math.random() * 50) + 20}% OFF`,
      isOnSale: true,
    }))
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            🔥 Hot Deals & Offers
          </h1>
          <p className="text-xl text-white/90 mb-8">
            Limited time offers on premium sports equipment
          </p>
          <div className="flex items-center justify-center space-x-2 text-lg">
            <Timer className="h-6 w-6" />
            <span className="font-bold">Deals refresh daily at midnight!</span>
          </div>
        </div>
      </section>

      {/* Flash Deals */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center mb-12">
            <Flame className="h-8 w-8 text-primary mr-3" />
            <h2 className="text-4xl font-bold">Flash Deals</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flashDeals.map((product) => (
              <div key={product.id} className="relative">
                <Card className="absolute top-2 left-2 z-10">
                  <CardContent className="p-2">
                    <div className="flex items-center space-x-1 text-sm font-bold text-destructive">
                      <Timer className="h-3 w-3" />
                      <span>{product.timeLeft}</span>
                    </div>
                  </CardContent>
                </Card>
                <ProductCard {...product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Deals */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center mb-12">
            <TrendingUp className="h-8 w-8 text-accent mr-3" />
            <h2 className="text-4xl font-bold">Daily Deals</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {dailyDeals.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Deal Categories */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Shop by Category</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Fitness Equipment", discount: "Up to 60% OFF", color: "bg-gradient-primary" },
              { title: "Athletic Wear", discount: "Up to 45% OFF", color: "bg-gradient-accent" },
              { title: "Outdoor Gear", discount: "Up to 50% OFF", color: "bg-gradient-hero" }
            ].map((category) => (
              <Card key={category.title} className={`${category.color} text-white cursor-pointer hover:scale-105 transition-transform duration-300`}>
                <CardContent className="p-8 text-center">
                  <h3 className="text-2xl font-bold mb-2">{category.title}</h3>
                  <p className="text-xl font-bold">{category.discount}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Deals;