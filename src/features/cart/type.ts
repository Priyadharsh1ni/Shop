import { ProductId } from '../../data/products';

export type CartState = Record<ProductId, number>;

export interface ItemBreakdown {
  productId: ProductId;
  quantity: number;
  itemPrice: number;   
  savings: number;     
  finalCost: number;   
}


export interface AppliedOffer {
  description: string;
  saving: number;
}


export interface BillSummary {
  items: ItemBreakdown[];
  subtotal: number;
  totalSavings: number;
  total: number;
  offers?: AppliedOffer[];
}