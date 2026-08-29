export const initialOrders = [
  {
    id: 'ORD-1001',
    userId: 'u1',
    date: '2026-08-02',
    status: 'Delivered',
    total: 128,
    items: [
      { productId: 1, name: 'Aria Wireless Headphones', quantity: 1, price: 89 },
      { productId: 5, name: 'Clip Mini Bluetooth Speaker', quantity: 1, price: 22 },
    ],
    address: '12 Al Rainbow St, Amman',
  },
  {
    id: 'ORD-1002',
    userId: 'u1',
    date: '2026-08-10',
    status: 'Shipped',
    total: 99,
    items: [{ productId: 16, name: 'Quickstrike Mechanical Keyboard', quantity: 1, price: 99 }],
    address: '12 Al Rainbow St, Amman',
  },
  {
    id: 'ORD-1003',
    userId: 'u1',
    date: '2026-08-14',
    status: 'Processing',
    total: 158,
    items: [
      { productId: 11, name: 'Orbit Smartwatch', quantity: 1, price: 129 },
      { productId: 5, name: 'Clip Mini Bluetooth Speaker', quantity: 1, price: 22 },
    ],
    address: '12 Al Rainbow St, Amman',
  },
  {
    id: 'ORD-1004',
    userId: 'u2',
    date: '2026-08-15',
    status: 'Cancelled',
    total: 69,
    items: [{ productId: 15, name: 'Nova RGB Gaming Headset', quantity: 1, price: 69 }],
    address: '4 Wasfi Al Tal St, Amman',
  },
  {
    id: 'ORD-1005',
    userId: 'u1',
    date: '2026-08-19',
    status: 'Pending',
    total: 49,
    items: [{ productId: 17, name: 'Glide Pro Gaming Mouse', quantity: 1, price: 49 }],
    address: '12 Al Rainbow St, Amman',
  },
];

export const orderStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
