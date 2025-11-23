// seed.js — auto create demo users & demo orders for dashboard preview

(function() {
  const usersKey = 'andre_users';
  const ordersKey = 'andre_orders';

  // ---- Seed Demo Users ----
  if(!localStorage.getItem(usersKey)) {
    const demoUsers = [
      { id: 101, name: "Andre Dwi", email: "andre@example.com", password: "andre123" },
      { id: 102, name: "Budi Santoso", email: "budi@example.com", password: "budi123" },
      { id: 103, name: "Citra Lestari", email: "citra@example.com", password: "citra123" }
    ];
    localStorage.setItem(usersKey, JSON.stringify(demoUsers));
  }

  // ---- Seed Demo Orders ----
  if(!localStorage.getItem(ordersKey)) {
    const demoOrders = [
      {
        id: 5001,
        customerEmail: "andre@example.com",
        createdAt: "2025-01-10T10:10:00",
        total: 850000,
        status: "Completed",
        items: [
          { name: "Wireless Mouse", qty: 1 },
          { name: "Keyboard Mechanical", qty: 1 }
        ]
      },
      {
        id: 5002,
        customerEmail: "andre@example.com",
        createdAt: "2025-01-20T14:20:00",
        total: 350000,
        status: "Pending",
        items: [
          { name: "USB Hub", qty: 1 }
        ]
      },
      {
        id: 6011,
        customerEmail: "budi@example.com",
        createdAt: "2025-01-12T12:40:00",
        total: 220000,
        status: "Completed",
        items: [
          { name: "Phone Case", qty: 2 }
        ]
      }
    ];
    localStorage.setItem(ordersKey, JSON.stringify(demoOrders));
  }
})();
