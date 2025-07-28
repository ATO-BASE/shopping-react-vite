import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  CreditCard, 
  Truck, 
  MapPin, 
  User, 
  Mail, 
  Phone,
  Shield,
  Check
} from "lucide-react";

const Checkout = () => {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("card");

  const orderItems = [
    {
      id: "1",
      name: "Pro Runner X1 Athletic Shoes",
      price: 89.99,
      quantity: 2,
      image: "/api/placeholder/80/80"
    },
    {
      id: "2",
      name: "Premium Yoga Mat",
      price: 49.99,
      quantity: 1,
      image: "/api/placeholder/80/80"
    }
  ];

  const subtotal = 229.97;
  const shipping = 0; // Free shipping
  const tax = 18.40;
  const total = 248.37;

  return (
    <div className="min-h-screen">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-muted/30 py-4">
        <div className="container mx-auto px-4">
          <nav className="text-sm">
            <a href="/" className="text-muted-foreground hover:text-primary">Home</a>
            <span className="mx-2 text-muted-foreground">/</span>
            <a href="/cart" className="text-muted-foreground hover:text-primary">Cart</a>
            <span className="mx-2 text-muted-foreground">/</span>
            <span className="font-medium">Checkout</span>
          </nav>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-background py-6 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center space-x-8">
            {[
              { number: 1, title: "Shipping", icon: Truck },
              { number: 2, title: "Payment", icon: CreditCard },
              { number: 3, title: "Review", icon: Check }
            ].map((stepItem, index) => (
              <div key={stepItem.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  step >= stepItem.number 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted text-muted-foreground'
                }`}>
                  <stepItem.icon className="h-5 w-5" />
                </div>
                <span className={`ml-2 font-medium ${
                  step >= stepItem.number ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {stepItem.title}
                </span>
                {index < 2 && (
                  <div className={`w-12 h-px mx-4 ${
                    step > stepItem.number ? 'bg-primary' : 'bg-border'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Truck className="h-5 w-5 mr-2" />
                    Shipping Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Contact Info */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input id="email" type="email" placeholder="john@example.com" />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Shipping Address */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Shipping Address</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input id="firstName" placeholder="John" />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input id="lastName" placeholder="Doe" />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="address">Address *</Label>
                        <Input id="address" placeholder="123 Main Street" />
                      </div>
                      
                      <div>
                        <Label htmlFor="apartment">Apartment, suite, etc. (optional)</Label>
                        <Input id="apartment" placeholder="Apt 2B" />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="city">City *</Label>
                          <Input id="city" placeholder="New York" />
                        </div>
                        <div>
                          <Label htmlFor="state">State *</Label>
                          <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                            <option value="">Select State</option>
                            <option value="NY">New York</option>
                            <option value="CA">California</option>
                            <option value="TX">Texas</option>
                          </select>
                        </div>
                        <div>
                          <Label htmlFor="zip">ZIP Code *</Label>
                          <Input id="zip" placeholder="10001" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Shipping Options */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Shipping Method</h3>
                    <RadioGroup defaultValue="standard" className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-input rounded-lg">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="standard" id="standard" />
                          <Label htmlFor="standard" className="flex-1">
                            <div className="font-medium">Standard Shipping</div>
                            <div className="text-sm text-muted-foreground">5-7 business days</div>
                          </Label>
                        </div>
                        <span className="font-medium text-success">Free</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border border-input rounded-lg">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="express" id="express" />
                          <Label htmlFor="express" className="flex-1">
                            <div className="font-medium">Express Shipping</div>
                            <div className="text-sm text-muted-foreground">2-3 business days</div>
                          </Label>
                        </div>
                        <span className="font-medium">$9.99</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 border border-input rounded-lg">
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="overnight" id="overnight" />
                          <Label htmlFor="overnight" className="flex-1">
                            <div className="font-medium">Overnight Shipping</div>
                            <div className="text-sm text-muted-foreground">Next business day</div>
                          </Label>
                        </div>
                        <span className="font-medium">$24.99</span>
                      </div>
                    </RadioGroup>
                  </div>

                  <Button onClick={() => setStep(2)} variant="hero" size="lg" className="w-full">
                    Continue to Payment
                  </Button>
                </CardContent>
              </Card>
            )}

            {step === 2 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="h-5 w-5 mr-2" />
                    Payment Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Payment Methods */}
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                    <div className="flex items-center space-x-2 p-4 border border-input rounded-lg">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card" className="flex-1 flex items-center">
                        <CreditCard className="h-5 w-5 mr-2" />
                        Credit / Debit Card
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 p-4 border border-input rounded-lg">
                      <RadioGroupItem value="paypal" id="paypal" />
                      <Label htmlFor="paypal" className="flex-1">PayPal</Label>
                    </div>
                    
                    <div className="flex items-center space-x-2 p-4 border border-input rounded-lg">
                      <RadioGroupItem value="apple" id="apple" />
                      <Label htmlFor="apple" className="flex-1">Apple Pay</Label>
                    </div>
                  </RadioGroup>

                  {paymentMethod === "card" && (
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="cardNumber">Card Number *</Label>
                        <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiry">Expiry Date *</Label>
                          <Input id="expiry" placeholder="MM/YY" />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV *</Label>
                          <Input id="cvv" placeholder="123" />
                        </div>
                      </div>
                      
                      <div>
                        <Label htmlFor="cardName">Name on Card *</Label>
                        <Input id="cardName" placeholder="John Doe" />
                      </div>
                    </div>
                  )}

                  <Separator />

                  {/* Billing Address */}
                  <div className="flex items-center space-x-2">
                    <Checkbox id="sameAsShipping" defaultChecked />
                    <Label htmlFor="sameAsShipping">Billing address same as shipping</Label>
                  </div>

                  <div className="flex space-x-4">
                    <Button onClick={() => setStep(1)} variant="outline" size="lg" className="flex-1">
                      Back to Shipping
                    </Button>
                    <Button onClick={() => setStep(3)} variant="hero" size="lg" className="flex-1">
                      Review Order
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {step === 3 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Check className="h-5 w-5 mr-2" />
                    Review Your Order
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Order Items */}
                  <div>
                    <h3 className="font-semibold mb-4">Order Items</h3>
                    <div className="space-y-4">
                      {orderItems.map((item) => (
                        <div key={item.id} className="flex items-center space-x-4 p-4 bg-muted/30 rounded-lg">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded-md"
                          />
                          <div className="flex-1">
                            <h4 className="font-medium">{item.name}</h4>
                            <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                          </div>
                          <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Shipping & Payment Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-2">Shipping Address</h4>
                      <div className="text-sm text-muted-foreground">
                        <p>John Doe</p>
                        <p>123 Main Street</p>
                        <p>New York, NY 10001</p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-2">Payment Method</h4>
                      <div className="text-sm text-muted-foreground">
                        <p>•••• •••• •••• 3456</p>
                        <p>Expires 12/25</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Security Notice */}
                  <div className="flex items-center space-x-2 p-4 bg-primary/10 rounded-lg">
                    <Shield className="h-5 w-5 text-primary" />
                    <span className="text-sm">Your payment information is encrypted and secure</span>
                  </div>

                  <div className="flex space-x-4">
                    <Button onClick={() => setStep(2)} variant="outline" size="lg" className="flex-1">
                      Back to Payment
                    </Button>
                    <Button variant="hero" size="lg" className="flex-1">
                      Place Order
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div>
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-success">Free</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="pt-4 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2">
                    <Shield className="h-4 w-4 text-primary" />
                    <span>SSL Encrypted Checkout</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Truck className="h-4 w-4 text-primary" />
                    <span>Free shipping included</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;