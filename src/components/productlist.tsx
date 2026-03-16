import { PRODUCTS } from '../data/products';
import { useAppDispatch } from '../app/hooks';
import { addItem } from '../features/cart/cartSlice';

export function ProductList() {
  const dispatch = useAppDispatch();

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold mb-4">Products</h2>

      {PRODUCTS.map((p) => (
        <div
          key={p.id}
          className="flex items-center justify-between border-b py-3 last:border-none"
        >
          <span className="font-medium">{p.name}</span>
          <span className="text-gray-600">£ {p.price.toFixed(2)}</span>

          <button
            onClick={() => dispatch(addItem(p.id))}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
}