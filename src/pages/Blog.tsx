import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar, User, Search, ArrowRight, TrendingUp } from "lucide-react";

const Blog = () => {
  const featuredPost = {
    id: 1,
    title: "The Ultimate Guide to Home Gym Setup in 2024",
    excerpt: "Transform your home into a fitness haven with these expert tips and equipment recommendations.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop",
    author: "Sarah Johnson",
    date: "Dec 15, 2024",
    category: "Fitness Tips",
    readTime: "8 min read"
  };

  const blogPosts = [
    {
      id: 2,
      title: "5 Best Running Shoes for Marathon Training",
      excerpt: "Discover the top-rated running shoes that will help you achieve your marathon goals.",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=250&fit=crop",
      author: "Mike Chen",
      date: "Dec 12, 2024",
      category: "Gear Reviews",
      readTime: "6 min read"
    },
    {
      id: 3,
      title: "Yoga for Athletes: Improve Flexibility and Performance",
      excerpt: "Learn how incorporating yoga into your training can boost athletic performance.",
      image: "https://images.unsplash.com/photo-1506629905057-c28287d4b8e8?w=400&h=250&fit=crop",
      author: "Emma Rodriguez",
      date: "Dec 10, 2024",
      category: "Training",
      readTime: "7 min read"
    },
    {
      id: 4,
      title: "Strength Training Basics: A Beginner's Guide",
      excerpt: "Master the fundamentals of strength training with this comprehensive guide.",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=250&fit=crop",
      author: "David Kim",
      date: "Dec 8, 2024",
      category: "Training",
      readTime: "9 min read"
    },
    {
      id: 5,
      title: "Outdoor Workouts: Making the Most of Nature",
      excerpt: "Take your fitness routine outside with these creative outdoor workout ideas.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop",
      author: "Lisa Park",
      date: "Dec 5, 2024",
      category: "Fitness Tips",
      readTime: "5 min read"
    },
    {
      id: 6,
      title: "Nutrition for Peak Athletic Performance",
      excerpt: "Fuel your body right with these nutrition strategies for optimal performance.",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=250&fit=crop",
      author: "Alex Thompson",
      date: "Dec 3, 2024",
      category: "Nutrition",
      readTime: "8 min read"
    },
    {
      id: 7,
      title: "Recovery and Rest: The Missing Piece in Your Fitness Puzzle",
      excerpt: "Understand why recovery is just as important as training for achieving your goals.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop",
      author: "Rachel Green",
      date: "Dec 1, 2024",
      category: "Recovery",
      readTime: "6 min read"
    }
  ];

  const categories = ["All", "Fitness Tips", "Gear Reviews", "Training", "Nutrition", "Recovery"];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-hero text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Sports & Fitness Blog
          </h1>
          <p className="text-xl text-white/90 mb-8">
            Expert tips, gear reviews, and training guides to elevate your fitness journey
          </p>
          
          {/* Search */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 h-5 w-5" />
              <Input
                placeholder="Search articles..."
                className="pl-10 pr-4 py-3 bg-white/10 border-white/20 text-white placeholder:text-white/70"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Post */}
        <section className="mb-16">
          <div className="flex items-center mb-8">
            <TrendingUp className="h-6 w-6 text-primary mr-2" />
            <h2 className="text-3xl font-bold">Featured Article</h2>
          </div>
          
          <Card className="overflow-hidden hover:shadow-medium transition-shadow duration-300">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <Badge className="mb-4">{featuredPost.category}</Badge>
                <h3 className="text-3xl font-bold mb-4">{featuredPost.title}</h3>
                <p className="text-muted-foreground mb-6 text-lg">{featuredPost.excerpt}</p>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <span>{featuredPost.readTime}</span>
                </div>
                
                <Button variant="hero" size="lg">
                  Read Article
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </Card>
        </section>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category}
              variant={category === "All" ? "default" : "outline"}
              size="sm"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Latest Articles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-medium transition-shadow duration-300">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <Badge className="mb-3">{post.category}</Badge>
                  <h3 className="text-xl font-bold mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                  
                  <div className="text-xs text-muted-foreground mt-2">
                    {post.readTime}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Newsletter Subscription */}
        <section className="mt-16 bg-gradient-card rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
          <p className="text-muted-foreground mb-6">
            Subscribe to our newsletter for the latest fitness tips and gear reviews
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input placeholder="Enter your email" className="flex-1" />
            <Button variant="hero">Subscribe</Button>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Blog;