import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

const CategoryShowcase = () => {
  const categories = [
    {
      id: "fitness",
      name: "Fitness Equipment",
      description: "Build strength and endurance",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
      itemCount: "500+ items",
      bgColor: "bg-gradient-to-br from-primary/20 to-accent/20"
    },
    {
      id: "running",
      name: "Running & Athletic",
      description: "Gear for runners and athletes",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop",
      itemCount: "300+ items",
      bgColor: "bg-gradient-to-br from-accent/20 to-warning/20"
    },
    {
      id: "yoga",
      name: "Yoga & Pilates",
      description: "Mind-body wellness essentials",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68e71?w=600&h=400&fit=crop",
      itemCount: "200+ items",
      bgColor: "bg-gradient-to-br from-success/20 to-primary/20"
    },
    {
      id: "outdoor",
      name: "Outdoor Sports",
      description: "Adventure and outdoor gear",
      image: "https://images.unsplash.com/photo-1551524164-6cf2ac26eb89?w=600&h=400&fit=crop",
      itemCount: "400+ items",
      bgColor: "bg-gradient-to-br from-warning/20 to-destructive/20"
    },
    {
      id: "team",
      name: "Team Sports",
      description: "Equipment for team activities",
      image: "https://images.unsplash.com/photo-1553778263-73a83f90c9c1?w=600&h=400&fit=crop",
      itemCount: "250+ items",
      bgColor: "bg-gradient-to-br from-accent/20 to-primary/20"
    },
    {
      id: "apparel",
      name: "Sports Apparel",
      description: "Performance clothing and gear",
      image: "https://images.unsplash.com/photo-1506629905607-e9349e09e129?w=600&h=400&fit=crop",
      itemCount: "600+ items",
      bgColor: "bg-gradient-to-br from-primary/20 to-success/20"
    }
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Shop by 
            <span className="bg-gradient-accent bg-clip-text text-transparent"> Category</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find exactly what you need for your sport or fitness routine. 
            From cardio to strength training, we've got you covered.
          </p>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Card 
              key={category.id}
              className="group overflow-hidden hover:shadow-medium transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-gradient-card"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 ${category.bgColor} group-hover:opacity-80 transition-opacity duration-300`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                <CardContent className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="mb-2">
                    <span className="text-sm font-medium text-primary-light">
                      {category.itemCount}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-200 mb-4">
                    {category.description}
                  </p>
                  <Button 
                    variant="outline-primary" 
                    size="sm"
                    className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-foreground group"
                  >
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;