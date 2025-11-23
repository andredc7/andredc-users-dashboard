// auth.js - simple localStorage auth for user dashboard
// Keys:
// - andre_users : array of {id,name,email,password}
// - andre_user_current : current logged in user {id,name,email}

// helpers
function getUsers(){
  return JSON.parse(localStorage.getItem('andre_users') || '[]');
}
function saveUsers(list){
  localStorage.setItem('andre_users', JSON.stringify(list));
}
function setCurrentUser(u){
  localStorage.setItem('andre_user_current', JSON.stringify(u));
  // notify other listeners
  window.dispatchEvent(new Event('storage'));
}
function getCurrentUser(){
  return JSON.parse(localStorage.getItem('andre_user_current') || 'null');
}
function logout(){
  localStorage.removeItem('andre_user_current');
  window.dispatchEvent(new Event('storage'));
  // prefer local dashboard login
  const loginLocal = 'login.html';
  location.href = loginLocal;
}

// Auto-seed demo user if none exist (helps demo)
(function seedIfNeeded(){
  if(!localStorage.getItem('andre_users')){
    const seed = [
      { id: 101, name: "Andre Dwi", email: "andre@example.com", password: "andre123" },
      { id: 102, name: "Budi Santoso", email: "budi@example.com", password: "budi123" }
    ];
    saveUsers(seed);
  }
})();

// Protect pages (redirect to login if not authenticated)
// Exclude public pages: login.html, register.html, forgot-password.html, reset-password.html
document.addEventListener('DOMContentLoaded', ()=>{
  const path = location.pathname.split('/').pop();
  const publicPages = ['login.html','register.html','forgot-password.html','reset-password.html'];
  const cur = getCurrentUser();

  // update nav login/logout if present
  const navLogin = document.getElementById('nav-login');
  const navLogout = document.getElementById('nav-logout');
  if(navLogin && navLogout){
    if(cur){
      navLogin.style.display = 'none';
      navLogout.style.display = 'block';
      navLogout.onclick = ()=> logout();
    } else {
      navLogin.style.display = 'block';
      navLogout.style.display = 'none';
    }
  }

  if(!cur && !publicPages.includes(path)){
    // redirect to login.html within the same folder
    const loc = path === '' ? 'login.html' : 'login.html';
    location.href = loc;
  }

  // Login form handler
  const loginForm = document.getElementById('loginForm') || document.getElementById('login-form');
  if(loginForm){
    loginForm.addEventListener('submit', e=>{
      e.preventDefault();
      const emailEl = loginForm.querySelector('input[type="email"]');
      const passEl = loginForm.querySelector('input[type="password"]');
      const email = (emailEl.value || '').trim().toLowerCase();
      const password = passEl.value || '';
      const users = getUsers();
      const user = users.find(u=>u.email.toLowerCase() === email && u.password === password);
      const msgEl = document.getElementById('loginMsg') || document.getElementById('login-msg');
      if(!user){
        if(msgEl) msgEl.textContent = 'Invalid credentials';
        return;
      }
      setCurrentUser({ id: user.id, name: user.name, email: user.email });
      location.href = 'index.html';
    });
  }

  // Register form handler
  const regForm = document.getElementById('registerForm') || document.getElementById('register-form');
  if(regForm){
    regForm.addEventListener('submit', e=>{
      e.preventDefault();
      const name = (regForm.querySelector('input[name="name"]')?.value || '').trim();
      const email = (regForm.querySelector('input[name="email"]')?.value || '').trim().toLowerCase();
      const password = regForm.querySelector('input[name="password"]')?.value || '';
      const msgEl = document.getElementById('regMsg') || document.getElementById('register-msg');
      if(!name || !email || !password){
        if(msgEl) msgEl.textContent = 'Please fill all fields';
        return;
      }
      const users = getUsers();
      if(users.find(u=>u.email.toLowerCase() === email)){
        if(msgEl) msgEl.textContent = 'Email already registered';
        return;
      }
      const id = Date.now();
      users.push({ id, name, email, password });
      saveUsers(users);
      setCurrentUser({ id, name, email });
      location.href = 'index.html';
    });
  }

  // Logout buttons (if multiple)
  document.querySelectorAll('#nav-logout, #logout-btn').forEach(btn=>{
    btn.addEventListener('click', e=>{
      e.preventDefault();
      logout();
    });
  });
});
