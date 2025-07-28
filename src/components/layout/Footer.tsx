import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin,
  CreditCard,
  Truck,
  Shield,
  RotateCcw
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      {/* Trust badges section */}
      <div className="bg-muted py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center space-y-2">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Truck className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">Free Shipping</h3>
              <p className="text-sm text-muted-foreground">On orders over $75</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <RotateCcw className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">Easy Returns</h3>
              <p className="text-sm text-muted-foreground">30-day returns</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">Secure Payment</h3>
              <p className="text-sm text-muted-foreground">SSL protected</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Phone className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">Expert assistance</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="font-bold text-xl">SportScape</span>
            </div>
            <p className="text-muted-foreground">
              Your premier destination for quality sports equipment and fitness gear. 
              Empowering athletes and fitness enthusiasts worldwide.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <a href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                About Us
              </a>
              <a href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                Contact
              </a>
              <a href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                Blog
              </a>
              <a href="/careers" className="text-muted-foreground hover:text-primary transition-colors">
                Careers
              </a>
              <a href="/press" className="text-muted-foreground hover:text-primary transition-colors">
                Press
              </a>
            </nav>
          </div>

          {/* Customer service */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Customer Service</h3>
            <nav className="flex flex-col space-y-2">
              <a href="/help" className="text-muted-foreground hover:text-primary transition-colors">
                Help Center
              </a>
              <a href="/shipping" className="text-muted-foreground hover:text-primary transition-colors">
                Shipping Info
              </a>
              <a href="/returns" className="text-muted-foreground hover:text-primary transition-colors">
                Returns & Exchanges
              </a>
              <a href="/size-guide" className="text-muted-foreground hover:text-primary transition-colors">
                Size Guide
              </a>
              <a href="/track-order" className="text-muted-foreground hover:text-primary transition-colors">
                Track Your Order
              </a>
            </nav>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Stay Updated</h3>
            <p className="text-muted-foreground">
              Subscribe to get special offers, new product launches, and fitness tips.
            </p>
            <div className="flex space-x-2">
              <Input placeholder="Enter your email" className="flex-1" />
              <Button variant="hero" size="sm">
                Subscribe
              </Button>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@sportscape.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>1-800-SPORT-SC</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>New York, NY</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator />

      {/* Bottom footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
          <div className="flex flex-col lg:flex-row items-center space-y-2 lg:space-y-0 lg:space-x-6">
            <p className="text-sm text-muted-foreground">
              © 2024 SportScape. All rights reserved.
            </p>
            <div className="flex space-x-4 text-sm">
              <a href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="/cookies" className="text-muted-foreground hover:text-primary transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
          
          {/* Payment methods */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground mr-2">We accept:</span>
            <div className="flex space-x-1">
              {["Visa", "MC", "Amex", "PayPal", "Apple Pay"].map((payment) => (
                <div
                  key={payment}
                  className="w-8 h-5 bg-muted rounded flex items-center justify-center"
                >
                  <CreditCard className="h-3 w-3 text-muted-foreground" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;