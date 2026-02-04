# 📝 Step-by-Step Setup Guide
## Konsi File Mein Kya Paste Karna Hai

---

## 🎯 Setup Steps (Ek-Ek Karke)

### ✅ Step 1: Project Folder Banana

```bash
# Vite se React project banao
npm create vite@latest react-crud-primereact -- --template react

# Folder mein jao
cd react-crud-primereact
```

---

### ✅ Step 2: Dependencies Install Karna

```bash
# Sare packages install karo (ek saath)
npm install react-hook-form yup @hookform/resolvers react-router-dom axios json-server primereact primeicons primeflex
```

**✔️ Ye packages install honge:**
- react-hook-form (form handling)
- yup (validation)
- @hookform/resolvers (yup + react-hook-form connector)
- react-router-dom (routing)
- axios (API calls)
- json-server (fake API server)
- primereact (UI components)
- primeicons (icons)
- primeflex (CSS utility classes)

---

### ✅ Step 3: Files Banana & Code Paste Karna

#### 📁 **Root Folder Mein:**

**1. File: `db.json`**
```bash
# Location: react-crud-primereact/db.json
```
<details>
<summary>📄 Code dekhne ke liye click karein</summary>

```json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "username": "johnd",
      "email": "john@example.com",
      "age": 25
    },
    {
      "id": 2,
      "name": "Jane Smith",
      "username": "janes",
      "email": "jane@example.com",
      "age": 22
    },
    {
      "id": 3,
      "name": "Sam Wilson",
      "username": "samw",
      "email": "sam@example.com",
      "age": 28
    }
  ]
}
```
</details>

---

**2. File: `index.html`** (agar nahi hai to banao)
```bash
# Location: react-crud-primereact/index.html
```
<details>
<summary>📄 Code dekhne ke liye click karein</summary>

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>React CRUD - PrimeReact</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```
</details>

---

#### 📁 **src/api/ Folder Mein:**

**3. Pehle folder banao:**
```bash
mkdir src/api
```

**4. File: `src/api/axios.js`**
<details>
<summary>📄 Pura code yahan hai</summary>

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000'
});

export default api;
```
</details>

---

#### 📁 **src/components/ Folder Mein:**

**5. Folder banao:**
```bash
mkdir src/components
```

**6. File: `src/components/Header.jsx`**
<details>
<summary>📄 Pura code yahan hai</summary>

```javascript
import React from 'react';

export default function Header() {
  return (
    <div 
      style={{ 
        backgroundColor: 'var(--indigo-700)',
        color: 'white',
        padding: '1rem'
      }}
    >
      <h2 style={{ margin: 0 }}>Users CRUD</h2>
    </div>
  );
}
```
</details>

---

#### 📁 **src/layout/ Folder Mein:**

**7. Folder banao:**
```bash
mkdir src/layout
```

**8. File: `src/layout/MainLayout.jsx`**
<details>
<summary>📄 Pura code yahan hai</summary>

```javascript
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';

export default function MainLayout() {
  return (
    <>
      <Header />
      <div className="p-4">
        <Outlet />
      </div>
    </>
  );
}
```
</details>

---

#### 📁 **src/validations/ Folder Mein:**

**9. Folder banao:**
```bash
mkdir src/validations
```

**10. File: `src/validations/validationSchema.js`**
<details>
<summary>📄 Pura code yahan hai</summary>

```javascript
import * as Yup from 'yup';

export const userValidationSchema = Yup.object().shape({
  name: Yup.string()
    .required('Name zaruri hai')
    .min(2, 'Name kam se kam 2 characters ka hona chahiye')
    .max(50, 'Name 50 characters se zyada nahi hona chahiye'),
  
  username: Yup.string()
    .required('Username zaruri hai')
    .min(3, 'Username kam se kam 3 characters ka hona chahiye')
    .max(20, 'Username 20 characters se zyada nahi hona chahiye')
    .matches(
      /^[a-zA-Z0-9_]+$/,
      'Username mein sirf letters, numbers aur underscore (_) ho sakte hain'
    ),
  
  email: Yup.string()
    .required('Email zaruri hai')
    .email('Valid email address daalein'),
  
  age: Yup.number()
    .required('Age zaruri hai')
    .positive('Age positive number honi chahiye')
    .integer('Age poori number honi chahiye')
    .min(1, 'Age kam se kam 1 honi chahiye')
    .max(120, 'Age 120 se zyada nahi ho sakti')
    .typeError('Age number honi chahiye')
});
```
</details>

---

#### 📁 **src/pages/ Folder Mein:**

**11. Folder banao:**
```bash
mkdir src/pages
```

**12. File: `src/pages/UserList.jsx`**

⚠️ **Ye sabse badi file hai - scroll down karke pura code copy karein**

<details>
<summary>📄 Pura code (expand karein)</summary>

File already created above - check the UserList.jsx file content
</details>

---

**13. File: `src/pages/AddEditUser.jsx`**

⚠️ **Ye bhi badi file hai - pura code copy karein**

<details>
<summary>📄 Pura code (expand karein)</summary>

File already created above - check the AddEditUser.jsx file content
</details>

---

#### 📁 **src/ Folder Mein (Main Files):**

**14. File: `src/App.jsx`** (Replace karein existing file ko)
<details>
<summary>📄 Pura code yahan hai</summary>

```javascript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import UserList from './pages/UserList';
import AddEditUser from './pages/AddEditUser';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<UserList />} />
          <Route path="/add" element={<AddEditUser />} />
          <Route path="/edit/:id" element={<AddEditUser />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```
</details>

---

**15. File: `src/main.jsx`** (Replace karein existing file ko)
<details>
<summary>📄 Pura code yahan hai</summary>

```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// PrimeReact CSS imports
import 'primereact/resources/primereact.min.css';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```
</details>

---

## 🚀 Run Karna

### Terminal 1: JSON Server
```bash
npx json-server --watch db.json --port 5000
```

### Terminal 2: React App
```bash
npm run dev
```

### Browser:
```
http://localhost:5173
```

---

## ✅ Final Checklist

- [ ] Sare folders bane hain? (api, components, layout, pages, validations)
- [ ] Sari files bani hain? (12+ files)
- [ ] `npm install` run kiya?
- [ ] JSON server chal raha hai? (Terminal 1)
- [ ] React app chal raha hai? (Terminal 2)
- [ ] Browser mein app dikh raha hai?
- [ ] Console mein error nahi hai? (F12)

---

## 📂 Final Folder Structure Check

```
react-crud-primereact/
├── db.json ✅
├── package.json ✅
├── index.html ✅
└── src/
    ├── main.jsx ✅
    ├── App.jsx ✅
    ├── api/
    │   └── axios.js ✅
    ├── components/
    │   └── Header.jsx ✅
    ├── layout/
    │   └── MainLayout.jsx ✅
    ├── pages/
    │   ├── UserList.jsx ✅
    │   └── AddEditUser.jsx ✅
    └── validations/
        └── validationSchema.js ✅
```

---

## 🆘 Problem Hai?

### Agar koi file missing hai:
1. Folder structure check karo
2. File names exactly same hone chahiye
3. Extensions (.jsx, .js) sahi hone chahiye

### Agar errors aa rahe hain:
1. Console check karo (F12)
2. JSON server running check karo
3. Base URL check karo (`http` not `https`)

---

**Ab aap ready hain! Happy Coding! 🎉**
