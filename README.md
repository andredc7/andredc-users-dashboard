# andre-user-dashboard

User Dashboard for Andre E-Commerce front-end (HTML/CSS/JS).

## Features
- Login / Register / Logout (localStorage)
- Dashboard overview (orders stats)
- Profile edit (updates localStorage)
- Order history (reads from `andre_orders`)
- Address book (per-user key)
- Change password (updates `andre_users`)
- Simple protection for pages (redirects to login when not authenticated)

## How to run locally
1. Place this folder under a parent folder that also contains the store (`/store`) if you want integration, or run standalone.
2. Serve with any static server so relative routing works:

npx serve .

or open `user/index.html` via a server.

3. If you already have an ecommerce checkout that writes `andre_orders`, orders will appear in this dashboard for the logged-in user.

## LocalStorage keys used
- `andre_users` — array of user objects `{id,name,email,password}`
- `andre_user_current` — current logged in user `{id,name,email}`
- `andre_orders` — array of order objects (used for history)
- `andre_user_address_<email>` — per-user address storage

## Notes
- This is a front-end demo only. Do NOT use localStorage for production auth.
- For integration with the `store` project, ensure both projects are served under the same origin (same domain / subfolder).

## Author
Andre Dwiyanto Cahyana — 2025

# andredc-user-dashboard

A personal **User Dashboard** UI for e-commerce users.  
Features include user auth, profile settings, orders list, address book, and password update — all running on static HTML, CSS, JS with LocalStorage mock.

## 🚀 Features
- Login, Register, Logout
- Forgot Password + Reset Password
- User Overview dashboard
- Profile page (edit name/email)
- Orders list (pre-seeded)
- Address book management
- Change password
- Delete account
- Responsive modern UI

## 📁 Structure
```
andredc-user-dashboard/
  index.html
  profile.html
  orders.html
  address.html
  settings.html
  login.html
  register.html
  forgot-password.html
  reset-password.html
  assets/
    css/style.css
    js/auth.js
    js/dashboard.js
    js/profile.js
    js/orders.js
    js/address.js
    js/settings.js
    js/reset-password.js
```

## ▶️ Run Locally
```bash
git clone https://github.com/USERNAME/andredc-user-dashboard.git
npx serve .
```

## 🌐 Deploy
### Vercel
- New Project → Import  
- Framework preset: **Other**  
- Output directory: `/`  
- Deploy  

### Netlify
- New site -> Import repo  
- Publish directory: `/`  

### Firebase Hosting
```bash
firebase init hosting
firebase deploy
```

## 👨‍💻 Author
Made by **Andre Dwiyanto Cahyana**  
Master of Computer Science — BINUS University  
