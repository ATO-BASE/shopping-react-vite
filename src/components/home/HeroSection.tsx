import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroSportsEquipment from "@/assets/hero-sports-equipment.jpg";
import heroFitnessLifestyle from "@/assets/hero-fitness-lifestyle.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect */}
      <div className="absolute inset-0">
        <div className="relative w-full h-full">
          <img
            src={heroSportsEquipment}
            alt="Sports Equipment"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-3xl">
          <div className="space-y-6 text-white">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-primary/20 backdrop-blur-sm rounded-full border border-white/20">
              <span className="text-sm font-medium">🏆 #1 Sports Equipment Store</span>
            </div>

            {/* Main heading */}
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Unleash Your
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Athletic Potential
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-gray-200 max-w-2xl">
              Discover premium sports equipment and fitness gear designed to elevate your performance. 
              From beginners to pros, we've got everything you need.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary">50K+</div>
                <div className="text-sm text-gray-300">Happy Athletes</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">10K+</div>
                <div className="text-sm text-gray-300">Products</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">4.9★</div>
                <div className="text-sm text-gray-300">Customer Rating</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                variant="hero" 
                size="xl"
                className="group"
              >
                Shop Now
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              
              <Button 
                variant="outline-primary" 
                size="xl"
                className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white hover:text-foreground"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 right-10 hidden lg:block">
        <div className="w-20 h-20 bg-primary/20 rounded-full backdrop-blur-sm animate-pulse" />
      </div>
      
      <div className="absolute bottom-20 left-10 hidden lg:block">
        <div className="w-32 h-32 bg-accent/20 rounded-full backdrop-blur-sm animate-pulse" />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full p-1">
          <div className="w-full h-3 bg-white/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;