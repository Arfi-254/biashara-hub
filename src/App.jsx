import React, { useState } from 'react';
import { initialCustomers, initialProducts, initialSales } from './data';
import { Bell, Settings, Menu} from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import SalesTab from './components/SalesTab';
import InventoryTab from './components/InventoryTab';
import CustomersTab from './components/CustomersTab';
import ReportsTab from './components/ReportsTab';


const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [products, setProducts] = useState(initialProducts);
  const [customers, setCustomers] = useState(initialCustomers);
  const [sales, setSales] = useState(initialSales);

  const addSale = (sale) => {
    setSales([sale, ...sales]);
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />
      
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsMobileOpen(true)}
                className="lg:hidden text-slate-600 hover:text-slate-900"
              >
                <Menu size={24} />
              </button>
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {activeTab === 'dashboard' && 'Dashboard'}
                  {activeTab === 'sales' && 'Make a Sale'}
                  {activeTab === 'inventory' && 'Inventory'}
                  {activeTab === 'customers' && 'Customers'}
                  {activeTab === 'reports' && 'Reports'}
                </h2>
                <p className="text-sm text-slate-500">
                  {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors relative">
                <Bell className="text-slate-600" size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <Settings className="text-slate-600" size={20} />
              </button>
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                MF
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <Dashboard products={products} sales={sales} customers={customers} />
          )}
          {activeTab === 'sales' && (
            <SalesTab products={products} customers={customers} onAddSale={addSale} />
          )}
          {activeTab === 'inventory' && (
            <InventoryTab products={products} setProducts={setProducts} />
          )}
          {activeTab === 'customers' && (
            <CustomersTab customers={customers} />
          )}
          {activeTab === 'reports' && (
            <ReportsTab sales={sales} products={products} />
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 px-6 py-4">
          <div className="flex items-center justify-between text-sm text-slate-600">
            <p>© 2025 Biashara Hub. Built for women entrepreneurs in Garissa.</p>
            <p>Version 1.0.0</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;