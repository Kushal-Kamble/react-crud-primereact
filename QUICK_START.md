# ⚡ Quick Start Guide (तुरंत शुरू करें)

## 🚀 Setup Steps (बिल्कुल आसान)

### Step 1: Project Setup
```bash
# Terminal kholo aur ye commands run karo:

# 1. Project folder mein jao
cd react-crud-primereact

# 2. Sare packages install karo
npm install
```

### Step 2: JSON Server Start Karo
```bash
# Naya terminal kholo (पहला terminal)
# Is command se fake API server chalu hoga

npx json-server --watch db.json --port 5000
```

**✅ Success Message Dikhna Chahiye:**
```
Resources
http://localhost:5000/users
```

### Step 3: React App Start Karo
```bash
# Doosra terminal kholo (दूसरा terminal)  
# Is command se React app chalu hoga

npm run dev
```

**✅ Success Message Dikhna Chahiye:**
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

### Step 4: Browser Mein Kholo
```
http://localhost:5173
```

---

## 📂 Konsi File Mein Kya Hai?

### 🔧 Configuration Files

| File | Kya Hai | Kya Karta Hai |
|------|---------|---------------|
| `package.json` | Dependencies list | Sare packages ki list |
| `db.json` | Fake database | JSON Server ka data |

### 📁 Source Files (src/)

| File Path | Kya Hai | Edit Karna Hai? |
|-----------|---------|-----------------|
| `src/main.jsx` | Entry point | ❌ Nahi (CSS imports) |
| `src/App.jsx` | Routing setup | ✅ Naye routes add karne ke liye |
| `src/api/axios.js` | API config | ❌ Nahi (base URL set hai) |
| `src/components/Header.jsx` | Header | ✅ Header text change karne ke liye |
| `src/layout/MainLayout.jsx` | Layout wrapper | ❌ Nahi |
| `src/pages/UserList.jsx` | Users list | ✅ Table customize karne ke liye |
| `src/pages/AddEditUser.jsx` | Add/Edit form | ✅ Form fields add/change karne ke liye |
| `src/validations/validationSchema.js` | Form validation | ✅ Validation rules change karne ke liye |

---

## ✅ Kya Check Karein?

### ✔️ JSON Server Chal Raha Hai?
```bash
# Browser mein ye URL kholo:
http://localhost:5000/users

# Agar data dikhe to sahi hai! 👍
```

### ✔️ React App Chal Raha Hai?
```bash
# Browser mein ye URL kholo:
http://localhost:5173

# Agar app dikhe to sahi hai! 👍
```

### ✔️ Console Mein Error Nahi Hai?
```bash
# Browser mein F12 press karo
# Console tab mein dekho
# Red errors nahi hone chahiye
```

---

## 🎯 Features Test Karo

### 1️⃣ Users List Dekho
- Home page par jao
- 3 users dikhne chahiye
- Search karo: "John"
- Sort karo: Name column click karo

### 2️⃣ Add New User
- "Add User" button click karo
- Form bharo:
  - Name: Test User
  - Username: testuser
  - Email: test@example.com  
  - Age: 25
- "Save" click karo
- Home page par naya user dikhe! ✅

### 3️⃣ Edit User
- Kisi user ke "Edit" button (pencil icon) par click karo
- Data change karo
- "Update" click karo
- Updated data dikhe! ✅

### 4️⃣ Delete User
- Kisi user ke "Delete" button (trash icon) par click karo
- Confirm dialog mein "OK" click karo
- User delete ho jaye! ✅

---

## ❌ Common Errors & Solutions

### Error 1: "Cannot GET /users"
**Problem:** JSON Server nahi chal raha  
**Solution:** Terminal 1 mein check karo JSON server running hai ya nahi
```bash
npx json-server --watch db.json --port 5000
```

### Error 2: "Failed to fetch"
**Problem:** Axios base URL galat hai  
**Solution:** `src/api/axios.js` mein check karo:
```javascript
baseURL: 'http://localhost:5000'  // https NAHI!
```

### Error 3: Blank page dikhai de raha
**Problem:** CSS files import nahi hui  
**Solution:** `src/main.jsx` mein check karo CSS imports hain ya nahi

### Error 4: "Module not found"
**Problem:** Dependencies install nahi hui  
**Solution:** 
```bash
npm install
```

---

## 📱 Next Steps

### ✅ Abhi Jo Kaam Karta Hai:
- ✔️ Users list dekh sakte hain
- ✔️ Search/filter/sort kar sakte hain
- ✔️ Naye users add kar sakte hain
- ✔️ Users edit kar sakte hain
- ✔️ Users delete kar sakte hain

### 🚀 Aage Kya Add Kar Sakte Hain:
- Toast notifications (success/error messages)
- Confirm dialog (delete confirmation)
- Loading spinner (data load hone tak)
- Error handling (better error messages)
- More fields in form
- Image upload

---

## 🆘 Help Chahiye?

### Check These:
1. ✅ JSON server running? (`localhost:5000/users`)
2. ✅ React app running? (`localhost:5173`)
3. ✅ Console mein errors? (F12)
4. ✅ Sari files sahi jagah par hain?

### Still Problem?
- README.md padhein (detailed guide)
- Console error copy karein
- Google search karein error message

---

**Happy Coding! 🎉**
