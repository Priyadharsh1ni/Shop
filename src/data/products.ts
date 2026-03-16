export type ProductId = 'bread' | 'milk' | 'cheese' | 'soup' | 'butter';

export interface Product {
  id: ProductId;
  name: string;
  price: number;
}

export const PRODUCTS: Product[] = [
  { id: 'bread', name: 'Bread', price: 1.1 },
  { id: 'milk', name: 'Milk', price: 0.5 },
  { id: 'cheese', name: 'Cheese', price: 0.9 },
  { id: 'soup', name: 'Soup', price: 0.6 },
  { id: 'butter', name: 'Butter', price: 1.2 },
];