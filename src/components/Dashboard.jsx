import {  TrendingUp, DollarSign, CreditCard, BarChart3, AlertCircle} from 'lucide-react';

const Dashboard = ({ products, sales, customers }) => {
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalProfit = sales.reduce((sum, sale) => sum + sale.profit, 0);
  const totalDebt = customers.reduce((sum, customer) => sum + customer.balance, 0);
  const lowStockItems = products.filter(p => p.quantity <= p.reorderLevel);

  const stats = [
    { label: 'Total Revenue', value: `KES ${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'emerald', trend: '+12%' },
    { label: 'Total Profit', value: `KES ${totalProfit.toLocaleString()}`, icon: TrendingUp, color: 'blue', trend: '+8%' },
    { label: 'Outstanding Debt', value: `KES ${totalDebt.toLocaleString()}`, icon: CreditCard, color: 'amber', trend: '-5%' },
    { label: 'Total Sales', value: sales.length, icon: BarChart3, color: 'purple', trend: '+15%' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl bg-${stat.color}-100`}>
                <stat.icon className={`text-${stat.color}-600`} size={24} />
              </div>
              <span className={`text-sm font-semibold px-2 py-1 rounded-full bg-${stat.color}-100 text-${stat.color}-700`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <div className="bg-amber-50 border-l-4 border-amber-500 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-amber-600 flex-shrink-0 mt-1" size={24} />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-amber-900 mb-2">Low Stock Alert</h3>
              <p className="text-amber-800 mb-3">{lowStockItems.length} items need restocking</p>
              <div className="space-y-2">
                {lowStockItems.map(item => (
                  <div key={item.id} className="flex justify-between items-center bg-white rounded-lg p-3">
                    <span className="font-medium text-slate-900">{item.name}</span>
                    <span className="text-sm text-amber-700">Only {item.quantity} left</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Sales</h3>
          <div className="space-y-3">
            {sales.slice(0, 5).map(sale => (
              <div key={sale.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-900">{sale.customer}</p>
                  <p className="text-sm text-slate-500">{sale.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-emerald-600">KES {sale.total}</p>
                  <p className="text-xs text-slate-500">{sale.paymentMethod}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Top Customers</h3>
          <div className="space-y-3">
            {customers.slice(0, 5).map(customer => (
              <div key={customer.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div>
                  <p className="font-medium text-slate-900">{customer.name}</p>
                  <p className="text-sm text-slate-500">{customer.phone}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">KES {customer.totalPurchases.toLocaleString()}</p>
                  {customer.balance > 0 && (
                    <p className="text-xs text-red-600">Owes: KES {customer.balance}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;