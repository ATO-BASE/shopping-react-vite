import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Target, 
  Award, 
  Users, 
  Heart, 
  Truck, 
  Shield, 
  RotateCcw,
  Star,
  Quote
} from "lucide-react";

const About = () => {
  const values = [
    {
      icon: <Target className="h-8 w-8 text-primary" />,
      title: "Quality First",
      description: "We partner with trusted brands to bring you only the highest quality sports equipment."
    },
    {
      icon: <Heart className="h-8 w-8 text-primary" />,
      title: "Customer Care",
      description: "Your satisfaction is our priority. We're here to support your fitness journey every step of the way."
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Expert Curation",
      description: "Our team of fitness experts carefully selects each product to ensure it meets our high standards."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Community Focus",
      description: "We believe in building a supportive community of athletes and fitness enthusiasts."
    }
  ];

  const features = [
    {
      icon: <Truck className="h-6 w-6 text-primary" />,
      title: "Fast & Free Shipping",
      description: "Free shipping on orders over $75"
    },
    {
      icon: <RotateCcw className="h-6 w-6 text-primary" />,
      title: "Easy Returns",
      description: "30-day hassle-free returns"
    },
    {
      icon: <Shield className="h-6 w-6 text-primary" />,
      title: "Secure Shopping",
      description: "Your data is always protected"
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      bio: "Former Olympic athlete with 10+ years in sports retail"
    },
    {
      name: "Mike Chen",
      role: "Head of Product",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      bio: "Fitness equipment expert and certified trainer"
    },
    {
      name: "Emma Rodriguez",
      role: "Customer Success",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      bio: "Dedicated to ensuring every customer has the best experience"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About SportScape
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Empowering athletes and fitness enthusiasts with premium sports equipment 
            and expert guidance since 2020. Your trusted partner in achieving fitness goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              Our Story
            </Button>
            <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-primary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground text-lg">
                <p>
                  SportScape was born from a simple belief: everyone deserves access to high-quality 
                  sports equipment that helps them achieve their fitness goals. Founded in 2020 by 
                  former Olympic athlete Sarah Johnson, we started as a small online store with a 
                  big vision.
                </p>
                <p>
                  Today, we've grown into a trusted destination for athletes, fitness enthusiasts, 
                  and weekend warriors alike. Our carefully curated selection of premium sports 
                  equipment comes from the world's most respected brands, ensuring you get the 
                  quality and performance you deserve.
                </p>
                <p>
                  But we're more than just an equipment store. We're a community of people 
                  passionate about fitness, health, and achieving personal bests. That's why 
                  we provide expert advice, training tips, and ongoing support to help you 
                  succeed in your fitness journey.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop"
                alt="SportScape team"
                className="rounded-lg shadow-medium"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-white p-4 rounded-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">50K+</div>
                  <div className="text-sm">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-medium transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose SportScape?</h2>
            <p className="text-xl text-muted-foreground">
              We make your fitness journey easier with these benefits
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-medium transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground">
              The passionate people behind SportScape
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-medium transition-all duration-300">
                <CardContent className="p-8">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonial */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto bg-gradient-card">
            <CardContent className="p-12 text-center">
              <Quote className="h-12 w-12 text-primary mx-auto mb-6" />
              <blockquote className="text-2xl font-medium mb-6 italic">
                "SportScape has completely transformed my home gym setup. The quality of their 
                products is outstanding, and their customer service goes above and beyond. 
                I couldn't be happier with my experience!"
              </blockquote>
              <div className="flex items-center justify-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <div className="font-bold">Alex Thompson</div>
              <div className="text-muted-foreground">Verified Customer</div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Fitness Journey?</h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of satisfied customers who trust SportScape for their fitness needs
          </p>
          <Button variant="secondary" size="lg">
            Shop Now
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;