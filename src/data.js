const initialProducts = [
  { id: 1, name: 'Unga (2kg)', quantity: 45, price: 180, costPrice: 150, category: 'Food', reorderLevel: 20 },
  { id: 2, name: 'Sugar (1kg)', quantity: 30, price: 150, costPrice: 120, category: 'Food', reorderLevel: 15 },
  { id: 3, name: 'Cooking Oil (1L)', quantity: 12, price: 320, costPrice: 280, category: 'Food', reorderLevel: 10 },
  { id: 4, name: 'Rice (1kg)', quantity: 8, price: 140, costPrice: 110, category: 'Food', reorderLevel: 15 },
  { id: 5, name: 'Soap', quantity: 25, price: 50, costPrice: 35, category: 'Household', reorderLevel: 20 },
];

const initialCustomers = [
  { id: 1, name: 'Amina Hassan', phone: '0712345678', balance: 450, totalPurchases: 12500, lastVisit: '2025-10-08' },
  { id: 2, name: 'Mohamed Ali', phone: '0723456789', balance: 890, totalPurchases: 8900, lastVisit: '2025-10-07' },
  { id: 3, name: 'Fatuma Ibrahim', phone: '0734567890', balance: 0, totalPurchases: 15600, lastVisit: '2025-10-09' },
  { id: 4, name: 'Ahmed Abdi', phone: '0745678901', balance: 1200, totalPurchases: 23400, lastVisit: '2025-10-06' },
];

const initialSales = [
  { id: 1, date: '2025-10-09', customer: 'Amina Hassan', items: 3, total: 850, profit: 120, paymentMethod: 'M-Pesa' },
  { id: 2, date: '2025-10-09', customer: 'Cash Sale', items: 2, total: 430, profit: 80, paymentMethod: 'Cash' },
  { id: 3, date: '2025-10-08', customer: 'Mohamed Ali', items: 5, total: 1200, profit: 200, paymentMethod: 'Credit' },
  { id: 4, date: '2025-10-08', customer: 'Fatuma Ibrahim', items: 4, total: 980, profit: 150, paymentMethod: 'M-Pesa' },
  { id: 5, date: '2025-10-07', customer: 'Cash Sale', items: 1, total: 320, profit: 40, paymentMethod: 'Cash' },
];

export {initialCustomers, initialSales, initialProducts}