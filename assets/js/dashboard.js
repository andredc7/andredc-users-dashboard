// dashboard.js - user dashboard overview (summary + small chart)
document.addEventListener('DOMContentLoaded', ()=>{
  const user = getCurrentUser();
  const welcomeEl = document.getElementById('welcome');
  if(welcomeEl) welcomeEl.textContent = `Welcome, ${user?.name || 'User'}`;

  // summary values
  const orders = JSON.parse(localStorage.getItem('andre_orders') || '[]');
  const myOrders = orders.filter(o => o.customerEmail === user?.email);

  const summaryOrdersEl = document.getElementById('summary-orders');
  const summaryDeliveryEl = document.getElementById('summary-delivery');
  const summarySpentEl = document.getElementById('summary-spent');

  if(summaryOrdersEl) summaryOrdersEl.textContent = myOrders.length || 0;
  if(summaryDeliveryEl) summaryDeliveryEl.textContent = myOrders.filter(o=> o.status === 'Pending').length || 0;
  if(summarySpentEl) summarySpentEl.textContent = 'Rp ' + (myOrders.reduce((s,o)=> s + (o.total || 0),0)).toLocaleString();

  // Chart: monthly spending (simple demonstration)
  const canvas = document.getElementById('userSpendChart');
  if(canvas && typeof Chart !== 'undefined'){
    // build monthly grouped data (year-month)
    const monthly = {};
    myOrders.forEach(o=>{
      const d = new Date(o.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
      monthly[key] = (monthly[key] || 0) + (o.total || 0);
    });
    const labels = Object.keys(monthly).sort();
    const data = labels.map(l => monthly[l]);

    new Chart(canvas.getContext('2d'), {
      type: 'line',
      data: { labels, datasets: [{ label: 'Monthly Spend', data, fill: true, tension: 0.3 }]},
      options: { responsive: true, plugins: { legend: { display: false } } }
    });
  }
});
