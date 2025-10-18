import { Plus, } from 'lucide-react';

const CustomersTab = ({ customers }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Customer Management</h2>
        <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-colors">
          <Plus size={20} />
          Add Customer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {customers.map(customer => (
          <div key={customer.id} className="border-2 border-slate-200 rounded-xl p-5 hover:border-emerald-500 transition-all">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-lg">{customer.name}</h3>
                <p className="text-sm text-slate-600">{customer.phone}</p>
              </div>
              {customer.balance > 0 && (
                <span className="bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded-full">
                  Debt
                </span>
              )}
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Total Purchases:</span>
                <span className="font-semibold">KES {customer.totalPurchases.toLocaleString()}</span>
              </div>
              {customer.balance > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Balance:</span>
                  <span className="font-semibold text-red-600">KES {customer.balance.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Last Visit:</span>
                <span className="font-medium">{customer.lastVisit}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomersTab;