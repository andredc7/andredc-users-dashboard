// orders.js - display user's orders
document.addEventListener('DOMContentLoaded', ()=>{
  const user = getCurrentUser();
  const orders = JSON.parse(localStorage.getItem('andre_orders') || '[]');
  const myOrders = orders.filter(o => o.customerEmail === user?.email);
  const listEl = document.getElementById('ordersList') || document.getElementById('order-list') || document.getElementById('order-list');

  if(!listEl){
    return;
  }

  if(!myOrders.length){
    listEl.innerHTML = '<p class="muted">You have no orders yet.</p>';
    return;
  }

  let html = '<table><thead><tr><th>ID</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>';
  myOrders.slice().reverse().forEach(o=>{
    html += `<tr>
      <td>${o.id}</td>
      <td>${new Date(o.createdAt).toLocaleDateString()}</td>
      <td>${(o.items||[]).map(i=>`${i.name} × ${i.qty}`).join('<br>')}</td>
      <td>Rp ${Number(o.total||0).toLocaleString()}</td>
      <td class="${o.status==='Completed'?'status-completed':'status-pending'}">${o.status}</td>
    </tr>`;
  });
  html += '</tbody></table>';
  listEl.innerHTML = html;
});
