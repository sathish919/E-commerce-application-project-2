
export type Category = 'Electronics' | 'Apparel' | 'Home & Living' | 'Accessories' | 'Fitness';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  stock: number;
  rating: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'admin';
}

export interface AppState {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  currentUser: User | null;
  view: 'shop' | 'cart' | 'admin' | 'orders' | 'profile';
}
