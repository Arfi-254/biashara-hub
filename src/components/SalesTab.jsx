import { useState } from 'react';
import { Package, Search, CheckCircle } from 'lucide-react';

const SalesTab = ({ products, customers, onAddSale }) => {
  const [cart, setCart] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [searchTerm, setSearchTerm] = useState('');

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item => item.id === id ? { ...item, quantity } : item));
    }
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const profit = cart.reduce((sum, item) => sum + ((item.price - item.costPrice) * item.quantity), 0);

  const completeSale = () => {
    if (cart.length === 0) return;
    
    const sale = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      customer: selectedCustomer ? selectedCustomer.name : 'Cash Sale',
      items: cart.length,
      total,
      profit,
      paymentMethod
    };
    
    onAddSale(sale);
    setCart([]);
    setSelectedCustomer(null);
    alert('Sale completed successfully!');
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Products List */}
      <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
          {filteredProducts.map(product => (
            <button
              key={product.id}
              onClick={() => addToCart(product)}
              className="bg-slate-50 hover:bg-emerald-50 border-2 border-slate-200 hover:border-emerald-500 rounded-xl p-4 transition-all text-left"
            >
              <div className="mb-2">
                <Package className="text-emerald-600" size={24} />
              </div>
              <h4 className="font-semibold text-slate-900 mb-1">{product.name}</h4>
              <p className="text-sm text-slate-600 mb-2">Stock: {product.quantity}</p>
              <p className="text-lg font-bold text-emerald-600">KES {product.price}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Current Sale</h3>

        {cart.length === 0 ? (
          <div className="text-center py-12 text-slate-400">
            <Package size={48} className="mx-auto mb-3 opacity-50" />
            <p>No items in cart</p>
          </div>
        ) : (
          <>
            <div className="space-y-3 mb-6 max-h-48 overflow-y-auto">
              {cart.map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium text-slate-900 text-sm">{item.name}</p>
                    <p className="text-xs text-slate-600">KES {item.price} × {item.quantity}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-lg bg-slate-200 hover:bg-slate-300 flex items-center justify-center text-slate-700 font-bold"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-lg bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center text-white font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-4 mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-slate-600">Subtotal:</span>
                <span className="font-semibold">KES {total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-slate-600">Profit:</span>
                <span className="font-semibold text-emerald-600">KES {profit.toLocaleString()}</span>
              </div>
            </div>

            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full mb-4 px-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
            >
              <option>Cash</option>
              <option>M-Pesa</option>
              <option>Credit</option>
            </select>

            <button
              onClick={completeSale}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <CheckCircle size={20} />
              Complete Sale
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default SalesTab;