import { ProductList } from './components/productlist';
import { Basket } from './components/Basket';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8 ">
      <h1 className="text-2xl font-bold mb-6">Shopping Basket</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 align-center">
        <ProductList />
        <Basket />
      </div>
    </div>
  );
}
