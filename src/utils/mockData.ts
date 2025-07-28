// Mock data for static functionality

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  avatar?: string;
  isLoggedIn: boolean;
  joinDate: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  badge?: string;
  isOnSale?: boolean;
  inStock?: boolean;
  description?: string;
  category?: string;
  brand?: string;
}

export interface CartItem extends Product {
  quantity: number;
  size?: string;
  color?: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  total: number;
  items: CartItem[];
  shipping: {
    address: string;
    method: string;
    cost: number;
  };
  payment: {
    method: string;
    last4?: string;
  };
}

// Mock user data
export const mockUser: User = {
  id: "user-1",
  name: "Sarah Johnson",
  email: "sarah.johnson@email.com",
  phone: "+1 (555) 123-4567",
  address: "123 Fitness Ave, Wellness City, WC 12345",
  avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
  isLoggedIn: false,
  joinDate: "January 2023"
};

// Mock authentication functions
export const authService = {
  login: (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === "demo@sportscape.com" && password === "demo123") {
          resolve({ ...mockUser, isLoggedIn: true });
        } else {
          reject(new Error("Invalid credentials"));
        }
      }, 1000);
    });
  },

  signup: (userData: Partial<User>): Promise<User> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          ...mockUser,
          ...userData,
          id: `user-${Date.now()}`,
          isLoggedIn: true,
          joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
        });
      }, 1000);
    });
  },

  logout: (): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 500);
    });
  }
};

// Mock cart service
export const cartService = {
  getCart: (): CartItem[] => {
    const saved = localStorage.getItem('sportscape-cart');
    return saved ? JSON.parse(saved) : [];
  },

  addToCart: (product: Product, quantity: number = 1, options?: { size?: string; color?: string }): void => {
    const cart = cartService.getCart();
    const existingItem = cart.find(item => 
      item.id === product.id && 
      item.size === options?.size && 
      item.color === options?.color
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        ...product,
        quantity,
        size: options?.size,
        color: options?.color
      });
    }

    localStorage.setItem('sportscape-cart', JSON.stringify(cart));
  },

  updateQuantity: (id: string, quantity: number, options?: { size?: string; color?: string }): void => {
    const cart = cartService.getCart();
    const itemIndex = cart.findIndex(item => 
      item.id === id && 
      item.size === options?.size && 
      item.color === options?.color
    );

    if (itemIndex !== -1) {
      if (quantity <= 0) {
        cart.splice(itemIndex, 1);
      } else {
        cart[itemIndex].quantity = quantity;
      }
      localStorage.setItem('sportscape-cart', JSON.stringify(cart));
    }
  },

  removeFromCart: (id: string, options?: { size?: string; color?: string }): void => {
    const cart = cartService.getCart();
    const filteredCart = cart.filter(item => 
      !(item.id === id && item.size === options?.size && item.color === options?.color)
    );
    localStorage.setItem('sportscape-cart', JSON.stringify(filteredCart));
  },

  clearCart: (): void => {
    localStorage.removeItem('sportscape-cart');
  }
};

// Mock favorites service
export const favoritesService = {
  getFavorites: (): string[] => {
    const saved = localStorage.getItem('sportscape-favorites');
    return saved ? JSON.parse(saved) : [];
  },

  addToFavorites: (productId: string): void => {
    const favorites = favoritesService.getFavorites();
    if (!favorites.includes(productId)) {
      favorites.push(productId);
      localStorage.setItem('sportscape-favorites', JSON.stringify(favorites));
    }
  },

  removeFromFavorites: (productId: string): void => {
    const favorites = favoritesService.getFavorites();
    const filteredFavorites = favorites.filter(id => id !== productId);
    localStorage.setItem('sportscape-favorites', JSON.stringify(filteredFavorites));
  },

  isFavorite: (productId: string): boolean => {
    const favorites = favoritesService.getFavorites();
    return favorites.includes(productId);
  }
};

// Mock order service
export const orderService = {
  createOrder: (cartItems: CartItem[], shippingInfo: any, paymentInfo: any): Promise<Order> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orderId = `ORD-${Date.now()}`;
        const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = subtotal > 75 ? 0 : 9.99;
        const tax = subtotal * 0.08;
        const total = subtotal + shipping + tax;

        const order: Order = {
          id: orderId,
          date: new Date().toLocaleDateString(),
          status: 'Processing',
          total,
          items: cartItems,
          shipping: {
            address: shippingInfo.address,
            method: 'Standard Shipping',
            cost: shipping
          },
          payment: {
            method: paymentInfo.method,
            last4: paymentInfo.cardNumber?.slice(-4)
          }
        };

        // Save order to localStorage for demo purposes
        const orders = orderService.getOrders();
        orders.unshift(order);
        localStorage.setItem('sportscape-orders', JSON.stringify(orders));

        resolve(order);
      }, 2000);
    });
  },

  getOrders: (): Order[] => {
    const saved = localStorage.getItem('sportscape-orders');
    return saved ? JSON.parse(saved) : [];
  },

  getOrder: (orderId: string): Order | null => {
    const orders = orderService.getOrders();
    return orders.find(order => order.id === orderId) || null;
  }
};

// Mock newsletter service
export const newsletterService = {
  subscribe: (email: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Newsletter subscription for: ${email}`);
        resolve(true);
      }, 1000);
    });
  }
};

// Mock search service
export const searchService = {
  search: (query: string, filters?: any): Promise<Product[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock search results - in real app this would be API call
        const mockResults: Product[] = [
          {
            id: "search-1",
            name: `${query} Pro Equipment`,
            price: 99.99,
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
            rating: 4.5,
            reviewCount: 42,
            inStock: true
          }
        ];
        resolve(mockResults);
      }, 500);
    });
  }
};