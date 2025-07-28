import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  User, 
  Package, 
  Heart, 
  Settings, 
  LogOut, 
  Edit,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Truck,
  CheckCircle,
  Clock,
  Star
} from "lucide-react";

const Profile = () => {
  const [user, setUser] = useState({
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    address: "123 Fitness Ave, Wellness City, WC 12345",
    joinDate: "January 2023",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
  });

  const orders = [
    {
      id: "ORD-2024-001",
      date: "Dec 15, 2024",
      status: "Delivered",
      total: 299.99,
      items: 3,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=80&h=80&fit=crop"
    },
    {
      id: "ORD-2024-002", 
      date: "Dec 10, 2024",
      status: "Shipped",
      total: 149.99,
      items: 2,
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=80&h=80&fit=crop"
    },
    {
      id: "ORD-2024-003",
      date: "Dec 5, 2024",
      status: "Processing",
      total: 89.99,
      items: 1,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop"
    }
  ];

  const favorites = [
    {
      id: "1",
      name: "Pro Runner X1 Athletic Shoes",
      price: 89.99,
      originalPrice: 119.99,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop",
      inStock: true
    },
    {
      id: "2",
      name: "Premium Yoga Mat",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1506629905057-c28287d4b8e8?w=200&h=200&fit=crop",
      inStock: true
    },
    {
      id: "3",
      name: "Adjustable Dumbbell Set",
      price: 299.99,
      originalPrice: 399.99,
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=200&h=200&fit=crop",
      inStock: false
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Delivered":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "Shipped":
        return <Truck className="h-4 w-4 text-primary" />;
      case "Processing":
        return <Clock className="h-4 w-4 text-warning" />;
      default:
        return <Package className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Delivered":
        return "text-success";
      case "Shipped":
        return "text-primary";
      case "Processing":
        return "text-warning";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="text-sm">
            <a href="/" className="text-muted-foreground hover:text-primary">Home</a>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="font-medium">My Profile</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                {/* User Info */}
                <div className="text-center mb-6">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-bold text-lg">{user.name}</h3>
                  <p className="text-muted-foreground text-sm">{user.email}</p>
                  <div className="flex items-center justify-center text-xs text-muted-foreground mt-2">
                    <Calendar className="h-3 w-3 mr-1" />
                    Member since {user.joinDate}
                  </div>
                </div>

                <Separator className="my-6" />

                {/* Navigation */}
                <nav className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start">
                    <User className="h-4 w-4 mr-2" />
                    Profile Info
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Package className="h-4 w-4 mr-2" />
                    Order History
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Heart className="h-4 w-4 mr-2" />
                    Favorites
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </Button>
                  <Separator className="my-4" />
                  <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </nav>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            <Tabs defaultValue="profile" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="orders">Orders</TabsTrigger>
                <TabsTrigger value="favorites">Favorites</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              {/* Profile Tab */}
              <TabsContent value="profile">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <User className="h-5 w-5 mr-2" />
                      Profile Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" value={user.name} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" value={user.email} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" value={user.phone} className="mt-1" />
                      </div>
                      <div>
                        <Label htmlFor="joinDate">Member Since</Label>
                        <Input id="joinDate" value={user.joinDate} disabled className="mt-1" />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Input id="address" value={user.address} className="mt-1" />
                    </div>

                    <div className="flex gap-4">
                      <Button variant="hero">
                        <Edit className="h-4 w-4 mr-2" />
                        Update Profile
                      </Button>
                      <Button variant="outline">Cancel</Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Orders Tab */}
              <TabsContent value="orders">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Package className="h-5 w-5 mr-2" />
                      Order History
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <Card key={order.id} className="border-l-4 border-l-primary">
                          <CardContent className="p-6">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                              <div className="flex items-center space-x-4">
                                <img
                                  src={order.image}
                                  alt="Order"
                                  className="w-16 h-16 rounded-lg object-cover"
                                />
                                <div>
                                  <div className="font-bold">{order.id}</div>
                                  <div className="text-sm text-muted-foreground">{order.date}</div>
                                  <div className="text-sm text-muted-foreground">
                                    {order.items} item{order.items > 1 ? 's' : ''}
                                  </div>
                                </div>
                              </div>
                              
                              <div className="flex items-center space-x-4">
                                <div className="text-right">
                                  <div className="font-bold">${order.total}</div>
                                  <div className={`flex items-center space-x-1 text-sm ${getStatusColor(order.status)}`}>
                                    {getStatusIcon(order.status)}
                                    <span>{order.status}</span>
                                  </div>
                                </div>
                                <Button variant="outline" size="sm">
                                  View Details
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Favorites Tab */}
              <TabsContent value="favorites">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Heart className="h-5 w-5 mr-2" />
                      Favorite Products
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {favorites.map((product) => (
                        <Card key={product.id} className="overflow-hidden">
                          <div className="aspect-square overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <CardContent className="p-4">
                            <h3 className="font-bold mb-2 line-clamp-2">{product.name}</h3>
                            <div className="flex items-center space-x-2 mb-3">
                              <span className="font-bold text-lg">${product.price}</span>
                              {product.originalPrice && (
                                <span className="text-sm text-muted-foreground line-through">
                                  ${product.originalPrice}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center justify-between">
                              <Badge variant={product.inStock ? "default" : "destructive"}>
                                {product.inStock ? "In Stock" : "Out of Stock"}
                              </Badge>
                              <Button variant="ghost" size="sm">
                                <Heart className="h-4 w-4 fill-primary text-primary" />
                              </Button>
                            </div>
                            <Button 
                              variant="hero" 
                              size="sm" 
                              className="w-full mt-3"
                              disabled={!product.inStock}
                            >
                              Add to Cart
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Settings className="h-5 w-5 mr-2" />
                        Account Settings
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <h4 className="font-medium mb-3">Password</h4>
                        <div className="space-y-3">
                          <Input type="password" placeholder="Current password" />
                          <Input type="password" placeholder="New password" />
                          <Input type="password" placeholder="Confirm new password" />
                        </div>
                        <Button variant="outline" className="mt-3">
                          Update Password
                        </Button>
                      </div>

                      <Separator />

                      <div>
                        <h4 className="font-medium mb-3">Email Preferences</h4>
                        <div className="space-y-3">
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" defaultChecked className="text-primary" />
                            <span>Order updates and shipping notifications</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" defaultChecked className="text-primary" />
                            <span>New product announcements</span>
                          </label>
                          <label className="flex items-center space-x-2">
                            <input type="checkbox" className="text-primary" />
                            <span>Promotional offers and discounts</span>
                          </label>
                        </div>
                      </div>

                      <Separator />

                      <div>
                        <h4 className="font-medium mb-3 text-destructive">Danger Zone</h4>
                        <Button variant="destructive" size="sm">
                          Delete Account
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Profile;