export interface ProductImage {
  src: string;
  alt: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
}

export interface ProductAttribute {
  name: string;
  options: string[];
}

export interface Product {
  id: string | number;
  name: string;
  price: number;
  regular_price?: number;
  sale_price?: number;
  on_sale: boolean;
  images: ProductImage[];
  description: string;
  short_description?: string;
  categories: string[];
  stock_status: 'instock' | 'outofstock' | 'onbackorder';
  stock_quantity?: number;
  rating: number;
  reviews: Review[];
  attributes: ProductAttribute[];
  isNew?: boolean;
}

export interface CartItem {
  id: string; // Combined product ID + options
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface BillingDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postcode: string;
  country: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  billing: BillingDetails;
  subtotal: number;
  shipping: number;
  total: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  date: string;
}

export interface WooCommerceCredentials {
  url: string;
  consumerKey: string;
  consumerSecret: string;
  isConnected: boolean;
  isSimulated: boolean;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  endpoint: string;
  status: number;
  payload?: string;
  response?: string;
}
