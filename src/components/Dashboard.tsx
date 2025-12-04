import { TrendingUp, TrendingDown, DollarSign, Package, ShoppingCart, Users } from 'lucide-react';

export function Dashboard() {
  const stats = [
    {
      label: 'Total Revenue',
      value: '₹45,231.89',
      change: '+20.1%',
      trend: 'up',
      icon: DollarSign,
    },
    {
      label: 'Products',
      value: '234',
      change: '+12',
      trend: 'up',
      icon: Package,
    },
    {
      label: 'Orders',
      value: '1,234',
      change: '+5.2%',
      trend: 'up',
      icon: ShoppingCart,
    },
    {
      label: 'Customers',
      value: '573',
      change: '-2.1%',
      trend: 'down',
      icon: Users,
    },
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'Electronics Store', amount: '₹1,899.96', status: 'Completed', time: '2 mins ago' },
    { id: '#ORD-002', customer: 'QuickMart Retail', amount: '₹456.50', status: 'Processing', time: '15 mins ago' },
    { id: '#ORD-003', customer: 'Tech World', amount: '₹2,499.97', status: 'Pending', time: '1 hour ago' },
    { id: '#ORD-004', customer: 'Super Bazaar', amount: '₹789.35', status: 'Completed', time: '2 hours ago' },
  ];

  const lowStockProducts = [
    { name: 'iPhone 15 Pro', stock: 8, sku: 'PHONE-103' },
    { name: 'LG Refrigerator 300L', stock: 6, sku: 'APP-601' },
    { name: 'Samsung 55" Smart TV', stock: 15, sku: 'TV-001' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your store today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className={`flex items-center gap-1 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  <span className="text-sm">{stat.change}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-gray-900">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">Recent Orders</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                  <div className="flex-1">
                    <p className="text-gray-900">{order.id}</p>
                    <p className="text-gray-500 text-sm">{order.customer}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <p className="text-gray-900">{order.amount}</p>
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      order.status === 'Completed' ? 'bg-green-100 text-green-700' :
                      order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.status}
                    </span>
                    <p className="text-gray-500 text-sm w-24">{order.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-gray-900">Low Stock Alert</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {lowStockProducts.map((product) => (
                <div key={product.sku} className="pb-4 border-b border-gray-100 last:border-0">
                  <p className="text-gray-900 mb-1">{product.name}</p>
                  <p className="text-gray-500 text-sm mb-2">SKU: {product.sku}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div 
                        className="bg-red-500 h-2 rounded-full" 
                        style={{ width: `${(product.stock / 20) * 100}%` }}
                      />
                    </div>
                    <span className="text-red-600 text-sm">{product.stock} left</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}