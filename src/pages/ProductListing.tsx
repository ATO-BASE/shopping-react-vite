import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/products/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Filter, 
  Search, 
  SlidersHorizontal, 
  Grid3X3, 
  List,
  ChevronDown
} from "lucide-react";
import { useState } from "react";
import runningShoes from "@/assets/products/running-shoes.jpg";
import dumbbells from "@/assets/products/dumbbells.jpg";
import yogaMat from "@/assets/products/yoga-mat.jpg";
import resistanceBands from "@/assets/products/resistance-bands.jpg";

const ProductListing = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('featured');

  // Sample products - in real app this would come from API
  const products = [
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
    // Duplicate for demo
    ...Array(8).fill(null).map((_, i) => ({
      id: `${i + 5}`,
      name: `Premium Sports Equipment ${i + 1}`,
      price: Math.floor(Math.random() * 200) + 30,
      originalPrice: Math.floor(Math.random() * 300) + 50,
      image: [runningShoes, dumbbells, yogaMat, resistanceBands][i % 4],
      rating: 4.5 + Math.random() * 0.5,
      reviewCount: Math.floor(Math.random() * 200) + 50,
      isOnSale: Math.random() > 0.5,
    }))
  ];

  const categories = [
    "All Categories",
    "Running & Athletic",
    "Fitness Equipment",
    "Yoga & Pilates",
    "Outdoor Sports",
    "Team Sports",
    "Swimming",
    "Cycling"
  ];

  const brands = [
    "Nike", "Adidas", "Under Armour", "Reebok", "Puma", "New Balance"
  ];

  const priceRanges = [
    "Under $25",
    "$25 - $50",
    "$50 - $100",
    "$100 - $200",
    "Over $200"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="text-sm">
            <a href="/" className="text-muted-foreground hover:text-primary">Home</a>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="font-medium">Products</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </h3>
                
                {/* Search */}
                <div className="mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input placeholder="Search products..." className="pl-10" />
                  </div>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <h4 className="font-medium mb-3">Categories</h4>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <label key={category} className="flex items-center space-x-2 cursor-pointer">
                        <input type="radio" name="category" className="text-primary" />
                        <span className="text-sm">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="font-medium mb-3">Price Range</h4>
                  <div className="space-y-2">
                    {priceRanges.map((range) => (
                      <label key={range} className="flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" className="text-primary" />
                        <span className="text-sm">{range}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Brands */}
                <div className="mb-6">
                  <h4 className="font-medium mb-3">Brands</h4>
                  <div className="space-y-2">
                    {brands.map((brand) => (
                      <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" className="text-primary" />
                        <span className="text-sm">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">Sports Equipment</h1>
                <p className="text-muted-foreground">
                  Showing {products.length} products
                </p>
              </div>
              
              <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                {/* Sort */}
                <div className="flex items-center space-x-2">
                  <span className="text-sm">Sort by:</span>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-input rounded-md px-3 py-1 text-sm bg-background"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Customer Rating</option>
                    <option value="newest">Newest First</option>
                  </select>
                </div>

                {/* View Mode */}
                <div className="flex items-center border border-input rounded-md">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="rounded-r-none"
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="rounded-l-none"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  {...product}
                  className={viewMode === 'list' ? 'flex-row' : ''}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">Previous</Button>
                <Button variant="default" size="sm">1</Button>
                <Button variant="outline" size="sm">2</Button>
                <Button variant="outline" size="sm">3</Button>
                <Button variant="outline" size="sm">Next</Button>
              </div>
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductListing;