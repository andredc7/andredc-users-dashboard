// address.js - per-user address book (simple)
document.addEventListener('DOMContentLoaded', ()=>{
  const user = getCurrentUser();
  if(!user) return;
  const key = `andre_user_address_${user.email}`;
  const textarea = document.getElementById('addrText') || document.getElementById('addr');

  const msgEl = document.getElementById('addrMsg') || document.getElementById('address-msg');
  if(textarea){
    textarea.value = localStorage.getItem(key) || '';
  }

  const form = document.getElementById('address-form');
  if(form){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const val = textarea.value.trim();
      localStorage.setItem(key, val);
      if(msgEl) msgEl.textContent = 'Address saved';
    });
  } else {
    const saveBtn = document.getElementById('saveAddress');
    if(saveBtn){
      saveBtn.addEventListener('click', e=>{
        e.preventDefault();
        const val = textarea.value.trim();
        localStorage.setItem(key, val);
        if(msgEl) msgEl.textContent = 'Address saved';
      });
    }
  }
});
