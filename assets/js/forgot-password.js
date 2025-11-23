// client-side only forgot password flow (no email) - store reset token in localStorage
document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('forgotForm') || document.getElementById('forgot-form');
  const msgEl = document.getElementById('forgotMsg') || document.getElementById('fp-msg');

  if(!form) return;

  form.addEventListener('submit', e=>{
    e.preventDefault();
    const email = (form.querySelector('input[type="email"]').value || '').trim().toLowerCase();
    const users = getUsers();
    const user = users.find(u=> u.email.toLowerCase() === email);
    if(!user){
      if(msgEl) msgEl.textContent = 'Email not found';
      return;
    }
    const token = 'rp_' + Date.now();
    localStorage.setItem('andre_reset_token', JSON.stringify({ email: user.email, token, createdAt: Date.now() }));
    // redirect to local reset page
    location.href = 'reset-password.html';
  });
});
