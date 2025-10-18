import React, { useState } from 'react';
import { Plus, Edit2, Trash2} from 'lucide-react';

const InventoryTab = ({ products, setProducts }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const deleteProduct = (id) => {
    if (confirm('Delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Inventory Management</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl font-semibold flex items-center gap-2 transition-colors"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-slate-200">
              <th className="text-left py-3 px-4 font-semibold text-slate-700">Product</th>
              <th className="text-left py-3 px-4 font-semibold text-slate-700">Category</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-700">Stock</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-700">Price</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-700">Cost</th>
              <th className="text-right py-3 px-4 font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="py-3 px-4 font-medium">{product.name}</td>
                <td className="py-3 px-4 text-slate-600">{product.category}</td>
                <td className={`py-3 px-4 text-right font-semibold ${
                  product.quantity <= product.reorderLevel ? 'text-red-600' : 'text-slate-900'
                }`}>
                  {product.quantity}
                </td>
                <td className="py-3 px-4 text-right">KES {product.price}</td>
                <td className="py-3 px-4 text-right text-slate-600">KES {product.costPrice}</td>
                <td className="py-3 px-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 hover:bg-blue-100 rounded-lg transition-colors">
                      <Edit2 size={16} className="text-blue-600" />
                    </button>
                    <button 
                      onClick={() => deleteProduct(product.id)}
                      className="p-2 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} className="text-red-600" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryTab