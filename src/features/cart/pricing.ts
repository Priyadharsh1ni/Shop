import { PRODUCTS, ProductId } from '../../data/products';
import { BillSummary, ItemBreakdown } from './type';

const priceMap = Object.fromEntries(
  PRODUCTS.map(p => [p.id, p.price])
) as Record<ProductId, number>;

export function calculateBill(cart: Record<ProductId, number>): BillSummary {
  let subtotal = 0;
  let totalSavings = 0;
  const items: ItemBreakdown[] = [];

  for (const productId in cart) {
    const qty = cart[productId as ProductId];
    if (!qty) continue;

    const unitPrice = priceMap[productId as ProductId];
    const itemPrice = unitPrice * qty;
    let savings = 0;

   
    if (productId === 'cheese') {
      savings += Math.floor(qty / 2) * unitPrice;
    }

    if (productId === 'bread') {
      const soupCount = cart.soup;
      const discountedBreads = Math.min(qty, soupCount);
      savings += discountedBreads * (unitPrice / 2);
    }

    if (productId === 'butter') {
      savings += qty * (unitPrice / 3);
    }

    subtotal += itemPrice;
    totalSavings += savings;

    items.push({
      productId: productId as ProductId,
      quantity: qty,
      itemPrice,
      savings,
      finalCost: itemPrice - savings,
    });
  }

  return {
    items,
    subtotal,
    totalSavings,
    total: subtotal - totalSavings,
  };
}