import { useState } from 'react';
import { Search, Plus, Minus, Trash2, CreditCard, DollarSign } from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  image: string;
}

export function POS() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  const products: Product[] = [
    {
      id: '1',
      name: 'Samsung 55" Smart TV',
      price: 599.99,
      stock: 15,
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=100&h=100&fit=crop',
    },
    {
      id: '2',
      name: 'Sony Headphones',
      price: 249.99,
      stock: 34,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop',
    },
    {
      id: '3',
      name: 'iPhone 15 Pro',
      price: 999.99,
      stock: 8,
      image: 'https://images.unsplash.com/photo-1592286927505-86b3c8eb6c7c?w=100&h=100&fit=crop',
    },
    {
      id: '4',
      name: 'Dell Laptop 15"',
      price: 899.99,
      stock: 12,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&h=100&fit=crop',
    },
    {
      id: '5',
      name: 'Coca Cola 2L',
      price: 2.99,
      stock: 245,
      image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=100&h=100&fit=crop',
    },
    {
      id: '6',
      name: 'Lay\'s Chips 200g',
      price: 3.49,
      stock: 189,
      image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=100&h=100&fit=crop',
    },
    {
      id: '7',
      name: 'Dove Shampoo 400ml',
      price: 7.99,
      stock: 156,
      image: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=100&h=100&fit=crop',
    },
    {
      id: '8',
      name: 'Tide Detergent 3kg',
      price: 15.99,
      stock: 87,
      image: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=100&h=100&fit=crop',
    },
    {
      id: '9',
      name: 'Nestle Cereal 500g',
      price: 5.99,
      stock: 234,
      image: 'https://images.unsplash.com/photo-1517686748617-ae1ff4d5cff9?w=100&h=100&fit=crop',
    },
    {
      id: '10',
      name: 'LG Refrigerator',
      price: 799.99,
      stock: 6,
      image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=100&h=100&fit=crop',
    },
  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image,
      }]);
    }
  };

  const updateQuantity = (id: string, change: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    
    alert(`Order completed!\nTotal: ₹${total.toFixed(2)}\n${customerPhone ? `Receipt sent to WhatsApp: ${customerPhone}` : 'No WhatsApp number provided'}`);
    setCart([]);
    setCustomerPhone('');
  };

  return (
    <div className="p-8 h-full flex gap-6">
      {/* Products Section */}
      <div className="flex-1 flex flex-col">
        <div className="mb-6">
          <h1 className="text-gray-900 mb-2">Point of Sale</h1>
          <p className="text-gray-600">Quick checkout system</p>
        </div>

        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 overflow-y-auto">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => addToCart(product)}
              className="bg-white p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all text-left"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-32 object-cover rounded-lg mb-3"
              />
              <p className="text-gray-900 mb-1">{product.name}</p>
              <p className="text-blue-600 mb-2">₹{product.price.toFixed(2)}</p>
              <p className="text-gray-500 text-sm">Stock: {product.stock}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Cart Section */}
      <div className="w-96 bg-white rounded-lg border border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-gray-900">Current Order</h2>
        </div>

        {/* Customer Info */}
        <div className="p-6 border-b border-gray-200">
          <label className="block text-gray-700 mb-2">Customer WhatsApp</label>
          <input
            type="tel"
            placeholder="+1234567890"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <CreditCard className="w-16 h-16 mb-4" />
              <p>No items in cart</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 pb-4 border-b border-gray-100">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <p className="text-gray-900 mb-1">{item.name}</p>
                    <p className="text-gray-600">₹{item.price.toFixed(2)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center hover:bg-gray-200"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-6 h-6 bg-gray-100 rounded flex items-center justify-center hover:bg-gray-200"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-auto p-1 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-900">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <>
            <div className="p-6 border-t border-gray-200 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (10%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-900 pt-3 border-t border-gray-200">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200">
              <button
                onClick={handleCheckout}
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <DollarSign className="w-5 h-5" />
                Complete Sale
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}