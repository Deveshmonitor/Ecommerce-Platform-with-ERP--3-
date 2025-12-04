import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Package } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  brand?: string;
  expiryDate?: string;
}

export function Inventory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Samsung 55" 4K Smart TV',
      sku: 'TV-001',
      category: 'Electronics - TV & Audio',
      price: 599.99,
      stock: 15,
      brand: 'Samsung',
      image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=100&h=100&fit=crop',
    },
    {
      id: '2',
      name: 'Sony Wireless Headphones',
      sku: 'AUDIO-102',
      category: 'Electronics - Audio',
      price: 249.99,
      stock: 34,
      brand: 'Sony',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop',
    },
    {
      id: '3',
      name: 'iPhone 15 Pro',
      sku: 'PHONE-103',
      category: 'Electronics - Mobile',
      price: 999.99,
      stock: 8,
      brand: 'Apple',
      image: 'https://images.unsplash.com/photo-1592286927505-86b3c8eb6c7c?w=100&h=100&fit=crop',
    },
    {
      id: '4',
      name: 'Dell Laptop 15"',
      sku: 'COMP-104',
      category: 'Electronics - Computers',
      price: 899.99,
      stock: 12,
      brand: 'Dell',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&h=100&fit=crop',
    },
    {
      id: '5',
      name: 'LG Refrigerator 300L',
      sku: 'FRIDGE-001',
      category: 'Appliances - Refrigerator',
      price: 799.99,
      stock: 6,
      brand: 'LG',
      image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=100&h=100&fit=crop',
    },
    {
      id: '6',
      name: 'Samsung Washing Machine 7kg',
      sku: 'WASH-001',
      category: 'Appliances - Washing Machine',
      price: 499.99,
      stock: 8,
      brand: 'Samsung',
      image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=100&h=100&fit=crop',
    },
    {
      id: '7',
      name: 'Philips Electric Kettle 1.8L',
      sku: 'KETTLE-001',
      category: 'Appliances - Kitchen',
      price: 45.99,
      stock: 24,
      brand: 'Philips',
      image: 'https://images.unsplash.com/photo-1563484677168-4b062f3072b9?w=100&h=100&fit=crop',
    },
    {
      id: '8',
      name: 'Bajaj Electric Iron 1200W',
      sku: 'IRON-001',
      category: 'Appliances - Kitchen',
      price: 29.99,
      stock: 32,
      brand: 'Bajaj',
      image: 'https://images.unsplash.com/photo-1574269910107-4f7d8b7f1e78?w=100&h=100&fit=crop',
    },
    {
      id: '9',
      name: 'Panasonic Microwave Oven 20L',
      sku: 'MICRO-001',
      category: 'Appliances - Kitchen',
      price: 149.99,
      stock: 10,
      brand: 'Panasonic',
      image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=100&h=100&fit=crop',
    },
    {
      id: '10',
      name: 'Dyson Air Purifier',
      sku: 'AIR-001',
      category: 'Appliances - Air Quality',
      price: 399.99,
      stock: 5,
      brand: 'Dyson',
      image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=100&h=100&fit=crop',
    },
    {
      id: '11',
      name: 'Prestige Induction Cooktop',
      sku: 'COOK-001',
      category: 'Appliances - Kitchen',
      price: 79.99,
      stock: 18,
      brand: 'Prestige',
      image: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=100&h=100&fit=crop',
    },
    {
      id: '12',
      name: 'Havells Ceiling Fan 48"',
      sku: 'FAN-001',
      category: 'Appliances - Cooling',
      price: 89.99,
      stock: 15,
      brand: 'Havells',
      image: 'https://images.unsplash.com/photo-1564012508144-8878c0ad0e65?w=100&h=100&fit=crop',
    },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: '',
    price: '',
    stock: '',
  });

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' ||
      (categoryFilter === 'electronics' && product.category.startsWith('Electronics')) ||
      (categoryFilter === 'appliances' && product.category.startsWith('Appliances'));
    
    return matchesSearch && matchesCategory;
  });

  const handleAddProduct = () => {
    if (formData.name && formData.sku && formData.price && formData.stock) {
      const newProduct: Product = {
        id: Date.now().toString(),
        name: formData.name,
        sku: formData.sku,
        category: formData.category,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop',
      };
      setProducts([...products, newProduct]);
      setFormData({ name: '', sku: '', category: '', price: '', stock: '' });
      setShowAddModal(false);
    }
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">Inventory Management</h1>
          <p className="text-gray-600">Manage your products and stock levels</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-4 py-3 rounded-lg transition-colors ${
              categoryFilter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            All Products
          </button>
          <button
            onClick={() => setCategoryFilter('electronics')}
            className={`px-4 py-3 rounded-lg transition-colors ${
              categoryFilter === 'electronics'
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Electronics
          </button>
          <button
            onClick={() => setCategoryFilter('appliances')}
            className={`px-4 py-3 rounded-lg transition-colors ${
              categoryFilter === 'appliances'
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            Appliances
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-gray-700">Product</th>
                <th className="px-6 py-4 text-left text-gray-700">SKU</th>
                <th className="px-6 py-4 text-left text-gray-700">Category</th>
                <th className="px-6 py-4 text-left text-gray-700">Brand</th>
                <th className="px-6 py-4 text-left text-gray-700">Price</th>
                <th className="px-6 py-4 text-left text-gray-700">Stock</th>
                <th className="px-6 py-4 text-left text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={product.image} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                      <span className="text-gray-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{product.sku}</td>
                  <td className="px-6 py-4 text-gray-600">{product.category}</td>
                  <td className="px-6 py-4 text-gray-600">{product.brand || '-'}</td>
                  <td className="px-6 py-4 text-gray-900">₹{product.price.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      product.stock > 50 ? 'bg-green-100 text-green-700' :
                      product.stock > 20 ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {product.stock} units
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <h2 className="text-gray-900">Add New Product</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Product Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter product name"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">SKU</label>
                <input
                  type="text"
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter SKU"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select category</option>
                  <optgroup label="Electronics">
                    <option value="Electronics - TV & Audio">TV & Audio</option>
                    <option value="Electronics - Mobile">Mobile</option>
                    <option value="Electronics - Computers">Computers</option>
                    <option value="Electronics - Audio">Audio</option>
                  </optgroup>
                  <optgroup label="Appliances">
                    <option value="Appliances - Refrigerator">Refrigerator</option>
                    <option value="Appliances - Washing Machine">Washing Machine</option>
                    <option value="Appliances - Kitchen">Kitchen Appliances</option>
                    <option value="Appliances - Air Quality">Air Quality</option>
                    <option value="Appliances - Cooling">Cooling</option>
                  </optgroup>
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Price</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0.00"
                  />
                </div>
                
                <div>
                  <label className="block text-gray-700 mb-2">Stock</label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="0"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddProduct}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}