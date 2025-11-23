// settings.js - delete account & other settings
document.addEventListener('DOMContentLoaded', ()=>{
  const user = getCurrentUser();
  if(!user) return;

  // delete account
  const deleteBtn = document.getElementById('deleteAccount');
  const delMsg = document.getElementById('delMsg') || document.getElementById('settings-msg');
  if(deleteBtn){
    deleteBtn.addEventListener('click', ()=>{
      if(!confirm('Delete your account? This action cannot be undone.')) return;
      let users = getUsers();
      users = users.filter(u => u.email !== user.email);
      saveUsers(users);
      logout();
    });
  }

  // change password if on page with password form (older variant)
  const pwForm = document.getElementById('password-form');
  if(pwForm){
    pwForm.addEventListener('submit', e=>{
      e.preventDefault();
      const oldPass = document.getElementById('oldPass').value;
      const newPass = document.getElementById('newPass').value;
      const users = getUsers();
      const idx = users.findIndex(u=> u.email === user.email);
      if(idx === -1){
        if(delMsg) delMsg.textContent = 'User not found';
        return;
      }
      if(users[idx].password !== oldPass){
        if(delMsg) delMsg.textContent = 'Incorrect current password';
        return;
      }
      users[idx].password = newPass;
      saveUsers(users);
      if(delMsg) delMsg.textContent = 'Password updated';
    });
  }
});
