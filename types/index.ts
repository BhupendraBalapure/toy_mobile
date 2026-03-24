export interface User {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  role: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
  enabled: boolean;
  _count?: { products: number };
}

export interface Brand {
  id: string;
  name: string;
  logo?: string;
  type: string;
  status: boolean;
  _count?: { products: number };
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discount: number;
  stock: number;
  images: string;
  ageGroup: string;
  safetyInfo?: string;
  status: boolean;
  featured: boolean;
  soldCount: number;
  categoryId: string;
  brandId: string;
  createdAt: string;
  category?: Category;
  brand?: Brand;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  discount: number;
  images: string;
  quantity: number;
  brand?: { name: string };
}

export interface WishlistItem {
  id: string;
  name: string;
  price: number;
  discount: number;
  images: string;
  brand?: { name: string };
}

export interface Order {
  id: string;
  orderId: string;
  totalAmount: number;
  status: string;
  paymentMode: string;
  shippingAddress: string;
  userId: string;
  createdAt: string;
  items: OrderItem[];
  user?: User;
}

export interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  orderId: string;
  productId: string;
  product?: Product;
}

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  link?: string;
  active: boolean;
  order: number;
}

export interface BannerCTA {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  buttonText: string;
  buttonLink: string;
  showTitle: boolean;
  showButton: boolean;
  active: boolean;
  order: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}
