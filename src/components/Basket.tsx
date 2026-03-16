import { useAppDispatch, useAppSelector } from '../app/hooks';
import { addItem, removeItem } from '../features/cart/cartSlice';
import { calculateBill } from '../features/cart/pricing';
import { PRODUCTS } from '../data/products';

export function Basket() {
  const cart = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();
  const bill = calculateBill(cart);

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold mb-4">Basket</h2>

      {bill.items.map((item) => {
        const product = PRODUCTS.find(p => p.id === item.productId)!;

        return (
          <div key={item.productId} className="border-b pb-4 mb-4 last:border-none">
            <div className="flex justify-between items-center">
              <span className="font-medium">
                {product.name} £{product.price.toFixed(2)}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => dispatch(addItem(item.productId))}
                  className="bg-blue-500 text-white w-8 h-8 rounded"
                >
                  +
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => dispatch(removeItem(item.productId))}
                  className="border border-blue-500 text-blue-500 w-8 h-8 rounded"
                >
                  -
                </button>
              </div>
            </div>

            <div className="text-sm text-gray-600 mt-2">
              Item price £{product.price.toFixed(2)} × {item.quantity} = £
              {item.itemPrice.toFixed(2)}
            </div>

            {item.savings > 0 && (
              <div className="text-sm text-red-500 mt-1">
                Savings £{item.savings.toFixed(2)}
              </div>
            )}

            <div className="font-semibold mt-1">
              Item cost £{item.finalCost.toFixed(2)}
            </div>
          </div>
        );
      })}

      <div className="border-t pt-4 space-y-1">
        <div className="flex justify-between">
          <span>Sub Total</span>
          <span>£{bill.subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between text-red-600">
          <span>Savings</span>
          <span>-£{bill.totalSavings.toFixed(2)}</span>
        </div>

        <div className="flex justify-between font-bold text-lg">
          <span>Total Amount</span>
          <span>£{bill.total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}