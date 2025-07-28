import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingCart, ArrowRight, Filter } from "lucide-react";
import runningShoes from "@/assets/products/running-shoes.jpg";
import dumbbells from "@/assets/products/dumbbells.jpg";
import yogaMat from "@/assets/products/yoga-mat.jpg";
import resistanceBands from "@/assets/products/resistance-bands.jpg";

const Favorites = () => {
  const [favorites, setFavorites] = useState([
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
      inStock: true,
      addedDate: "Dec 15, 2024"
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
      inStock: true,
      addedDate: "Dec 12, 2024"
    },
    {
      id: "3",
      name: "Premium Eco-Friendly Yoga Mat",
      price: 49.99,
      image: yogaMat,
      rating: 4.7,
      reviewCount: 98,
      badge: "New Arrival",
      inStock: false,
      addedDate: "Dec 10, 2024"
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
      inStock: true,
      addedDate: "Dec 8, 2024"
    },
    // Additional favorites for demo
    ...Array(4).fill(null).map((_, i) => ({
      id: `fav-${i + 5}`,
      name: `Favorite Sport Equipment ${i + 1}`,
      price: Math.floor(Math.random() * 200) + 30,
      originalPrice: Math.floor(Math.random() * 300) + 50,
      image: [runningShoes, dumbbells, yogaMat, resistanceBands][i % 4],
      rating: 4.5 + Math.random() * 0.5,
      reviewCount: Math.floor(Math.random() * 200) + 50,
      isOnSale: Math.random() > 0.5,
      inStock: Math.random() > 0.3,
      addedDate: `Dec ${Math.floor(Math.random() * 15) + 1}, 2024`
    }))
  ]);

  const [filter, setFilter] = useState<'all' | 'in-stock' | 'on-sale'>('all');

  const filteredFavorites = favorites.filter(item => {
    if (filter === 'in-stock') return item.inStock;
    if (filter === 'on-sale') return item.isOnSale;
    return true;
  });

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter(item => item.id !== id));
  };

  const addAllToCart = () => {
    const inStockItems = filteredFavorites.filter(item => item.inStock);
    // Simulate adding to cart
    console.log('Adding to cart:', inStockItems);
  };

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        
        <div className="container mx-auto px-4 py-16">
          <div className="text-center max-w-md mx-auto">
            <Heart className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h1 className="text-3xl font-bold mb-4">No favorites yet</h1>
            <p className="text-muted-foreground mb-8">
              Start browsing and add products to your favorites for easy access later!
            </p>
            <Button variant="hero" size="lg">
              Start Shopping
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="text-sm">
            <a href="/" className="text-muted-foreground hover:text-primary">Home</a>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="font-medium">Favorites</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center">
              <Heart className="h-8 w-8 text-primary mr-3" />
              My Favorites
            </h1>
            <p className="text-muted-foreground">
              {filteredFavorites.length} of {favorites.length} products
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-4 sm:mt-0">
            {/* Filters */}
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Filter:</span>
              <div className="flex space-x-1">
                <Button
                  variant={filter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter('all')}
                >
                  All
                </Button>
                <Button
                  variant={filter === 'in-stock' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter('in-stock')}
                >
                  In Stock
                </Button>
                <Button
                  variant={filter === 'on-sale' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter('on-sale')}
                >
                  On Sale
                </Button>
              </div>
            </div>

            {/* Add All to Cart */}
            <Button variant="hero" onClick={addAllToCart}>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add All to Cart
            </Button>
          </div>
        </div>

        {/* Products Grid */}
        {filteredFavorites.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No products match your filter</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filter to see more products
            </p>
            <Button variant="outline" onClick={() => setFilter('all')}>
              Show All Favorites
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredFavorites.map((product) => (
              <div key={product.id} className="relative group">
                <ProductCard 
                  {...product} 
                  onRemoveFavorite={() => removeFavorite(product.id)}
                  showRemoveFavorite={true}
                />
                
                {/* Added Date */}
                <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  Added {product.addedDate}
                </div>
                
                {/* Out of Stock Overlay */}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-lg">
                    <div className="bg-destructive text-white px-4 py-2 rounded-lg font-bold">
                      Out of Stock
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Continue Shopping */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Continue Shopping
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Favorites;