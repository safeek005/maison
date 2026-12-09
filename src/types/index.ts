export type Category = 'women' | 'men' | 'streetwear' | 'accessories';

export type Subcategory =
  | 'dresses'
  | 'tops'
  | 'trousers'
  | 'skirts'
  | 'outerwear'
  | 'essentials'
  | 'shirts'
  | 't-shirts'
  | 'jackets'
  | 'blazers'
  | 'oversized-tees'
  | 'hoodies'
  | 'sweatshirts'
  | 'cargo-trousers'
  | 'bags'
  | 'belts'
  | 'sunglasses'
  | 'small-goods';

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'ONE SIZE';

export type CollectionName =
  | 'Modern Essentials'
  | 'The Tailoring Edit'
  | 'Everyday Form'
  | 'Contemporary Classics'
  | 'Urban Expression';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  subcategory: Subcategory;
  price: number;
  previousPrice?: number;
  description: string;
  details: string[];
  material: string;
  care: string;
  images: string[];
  sizes: Size[];
  colors: ProductColor[];
  collection: CollectionName;
  tags: string[];
  inStock: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  category: Category;
  size: Size;
  color: ProductColor;
  quantity: number;
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  notes?: string;
}

export interface DemoOrder {
  orderReference: string;
  createdAt: string;
  customer: CheckoutFormData;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

export type SortOption = 'recommended' | 'newest' | 'price-asc' | 'price-desc';
