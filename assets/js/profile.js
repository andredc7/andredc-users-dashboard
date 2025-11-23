// profile.js - edit user profile (name)
document.addEventListener('DOMContentLoaded', ()=>{
  const user = getCurrentUser();
  if(!user) return;

  const nameInput = document.getElementById('profName') || document.getElementById('pName');
  const emailInput = document.getElementById('profEmail') || document.getElementById('pEmail');
  const msgEl = document.getElementById('profileMsg') || document.getElementById('profile-msg');

  if(nameInput) nameInput.value = user.name || '';
  if(emailInput) emailInput.value = user.email || '';

  const saveBtn = document.getElementById('saveProfile') || document.getElementById('profile-form')?.querySelector('button');
  const form = document.getElementById('profile-form');

  function updateName(newName){
    const users = getUsers();
    const idx = users.findIndex(u => u.email === user.email);
    if(idx !== -1){
      users[idx].name = newName;
      saveUsers(users);
    }
    const updated = { ...user, name: newName };
    setCurrentUser(updated);
    if(msgEl) msgEl.textContent = 'Profile saved';
  }

  if(form){
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const newName = nameInput.value.trim();
      if(!newName) return;
      updateName(newName);
    });
  } else if(saveBtn){
    saveBtn.addEventListener('click', e=>{
      e.preventDefault();
      const newName = nameInput.value.trim();
      if(!newName) return;
      updateName(newName);
    });
  }
});
