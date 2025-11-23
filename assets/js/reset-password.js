// reset-password.js - read token and allow setting new password
document.addEventListener('DOMContentLoaded', ()=>{
  const tokenData = JSON.parse(localStorage.getItem('andre_reset_token') || 'null');
  const msgEl = document.getElementById('resetMsg') || document.getElementById('rp-msg');

  if(!tokenData){
    if(msgEl) msgEl.textContent = 'No reset session found';
    return;
  }

  const form = document.getElementById('resetForm') || document.getElementById('reset-form');
  if(!form) return;

  form.addEventListener('submit', e=>{
    e.preventDefault();
    const newPass = (form.querySelector('input[type="password"]').value || '').trim();
    if(!newPass){
      if(msgEl) msgEl.textContent = 'Please provide a new password';
      return;
    }
    const users = getUsers();
    const idx = users.findIndex(u=> u.email === tokenData.email);
    if(idx === -1){
      if(msgEl) msgEl.textContent = 'User not found';
      return;
    }
    users[idx].password = newPass;
    localStorage.setItem('andre_users', JSON.stringify(users));
    localStorage.removeItem('andre_reset_token');
    if(msgEl) msgEl.textContent = 'Password updated — redirecting to login...';
    setTimeout(()=> location.href = 'login.html', 1200);
  });
});
