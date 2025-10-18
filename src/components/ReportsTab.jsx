import { Download } from 'lucide-react';

const ReportsTab = ({ sales, products }) => {
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalProfit = sales.reduce((sum, sale) => sum + sale.profit, 0);
  const avgSale = totalRevenue / sales.length;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Sales Reports</h2>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-colors">
            <Download size={20} />
            Export Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
            <p className="text-emerald-100 mb-2">Total Revenue</p>
            <p className="text-3xl font-bold">KES {totalRevenue.toLocaleString()}</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <p className="text-blue-100 mb-2">Total Profit</p>
            <p className="text-3xl font-bold">KES {totalProfit.toLocaleString()}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <p className="text-purple-100 mb-2">Average Sale</p>
            <p className="text-3xl font-bold">KES {avgSale.toFixed(0)}</p>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-slate-200">
                <th className="text-left py-3 px-4 font-semibold text-slate-700">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-700">Customer</th>
                <th className="text-right py-3 px-4 font-semibold text-slate-700">Items</th>
                <th className="text-right py-3 px-4 font-semibold text-slate-700">Total</th>
                <th className="text-right py-3 px-4 font-semibold text-slate-700">Profit</th>
                <th className="text-left py-3 px-4 font-semibold text-slate-700">Payment</th>
              </tr>
            </thead>
            <tbody>
              {sales.map(sale => (
                <tr key={sale.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 px-4">{sale.date}</td>
                  <td className="py-3 px-4 font-medium">{sale.customer}</td>
                  <td className="py-3 px-4 text-right">{sale.items}</td>
                  <td className="py-3 px-4 text-right font-semibold">KES {sale.total.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-emerald-600 font-semibold">KES {sale.profit}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      sale.paymentMethod === 'Cash' ? 'bg-green-100 text-green-700' :
                      sale.paymentMethod === 'M-Pesa' ? 'bg-blue-100 text-blue-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {sale.paymentMethod}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportsTab;