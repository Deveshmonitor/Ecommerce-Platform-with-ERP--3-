import { Download, TrendingUp, DollarSign, Package, ShoppingCart } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function Reports() {
  const salesData = [
    { month: 'Jan', sales: 12000, orders: 145 },
    { month: 'Feb', sales: 15000, orders: 178 },
    { month: 'Mar', sales: 18000, orders: 210 },
    { month: 'Apr', sales: 16500, orders: 195 },
    { month: 'May', sales: 22000, orders: 256 },
    { month: 'Jun', sales: 25000, orders: 289 },
  ];

  const categoryData = [
    { name: 'Electronics', value: 55, color: '#3B82F6' },
    { name: 'FMCG - Beverages', value: 15, color: '#10B981' },
    { name: 'FMCG - Food', value: 12, color: '#F59E0B' },
    { name: 'FMCG - Personal Care', value: 10, color: '#EF4444' },
    { name: 'FMCG - Home Care', value: 8, color: '#8B5CF6' },
  ];

  const topProducts = [
    { name: 'Samsung Smart TV 55"', sold: 89, revenue: 53399.11 },
    { name: 'iPhone 15 Pro', sold: 67, revenue: 66999.33 },
    { name: 'Dell Laptop 15"', sold: 124, revenue: 111598.76 },
    { name: 'Coca Cola 2L', sold: 1245, revenue: 3722.55 },
    { name: 'Lay\'s Chips 200g', sold: 892, revenue: 3113.08 },
  ];

  const inventoryStatus = [
    { category: 'In Stock', count: 180, color: '#10B981' },
    { category: 'Low Stock', count: 34, color: '#F59E0B' },
    { category: 'Out of Stock', count: 12, color: '#EF4444' },
  ];

  const downloadReport = (type: string) => {
    alert(`Downloading ${type} report...`);
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-gray-900 mb-2">Reports & Analytics</h1>
          <p className="text-gray-600">Track your business performance</p>
        </div>
        <button
          onClick={() => downloadReport('Full')}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Download className="w-5 h-5" />
          Export Report
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Total Revenue</p>
          <p className="text-gray-900">₹108,500</p>
          <p className="text-green-600 text-sm mt-2">+18.7% vs last period</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-green-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Total Orders</p>
          <p className="text-gray-900">1,273</p>
          <p className="text-green-600 text-sm mt-2">+12.3% vs last period</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Products Sold</p>
          <p className="text-gray-900">3,456</p>
          <p className="text-green-600 text-sm mt-2">+8.5% vs last period</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-orange-600" />
            </div>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-gray-600 text-sm mb-1">Average Order</p>
          <p className="text-gray-900">₹85.23</p>
          <p className="text-green-600 text-sm mt-2">+5.2% vs last period</p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Sales Trend */}
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">Sales Trend</h2>
            <button
              onClick={() => downloadReport('Sales')}
              className="text-blue-600 hover:text-blue-700 text-sm"
            >
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#3B82F6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">Sales by Category</h2>
            <button
              onClick={() => downloadReport('Category')}
              className="text-blue-600 hover:text-blue-700 text-sm"
            >
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">Top Products</h2>
            <button
              onClick={() => downloadReport('Products')}
              className="text-blue-600 hover:text-blue-700 text-sm"
            >
              Export
            </button>
          </div>
          <div className="space-y-4">
            {topProducts.map((product, index) => (
              <div key={product.name} className="flex items-center gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-gray-900">{product.name}</p>
                  <p className="text-gray-500 text-sm">{product.sold} units sold</p>
                </div>
                <p className="text-gray-900">₹{product.revenue.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Status */}
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-gray-900">Inventory Status</h2>
            <button
              onClick={() => downloadReport('Inventory')}
              className="text-blue-600 hover:text-blue-700 text-sm"
            >
              Export
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={inventoryStatus}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                {inventoryStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}