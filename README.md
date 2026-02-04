# 🚀 React CRUD System - PrimeReact के साथ

## 📚 पूरी Guide (Hindi में)

यह एक complete CRUD (Create, Read, Update, Delete) application है जो **PrimeReact** UI library का उपयोग करता है।

---

## 📁 Folder Structure (फोल्डर संरचना)

```
react-crud-primereact/
│
├── db.json                          # JSON Server का fake database
├── package.json                     # सभी dependencies
├── README.md                        # यह file (setup guide)
├── index.html                       # Main HTML file
│
└── src/
    ├── main.jsx                    # React app का entry point
    ├── App.jsx                     # Main app component + routing
    ├── App.css                     # Custom styles (optional)
    │
    ├── api/
    │   └── axios.js                # Axios configuration
    │
    ├── components/
    │   └── Header.jsx              # Header component (har page par)
    │
    ├── layout/
    │   └── MainLayout.jsx          # Main layout wrapper
    │
    ├── pages/
    │   ├── UserList.jsx            # Users की list (READ)
    │   └── AddEditUser.jsx         # User add/edit form
    │
    └── validations/
        └── validationSchema.js     # Form validation rules (Yup)
```

---

## 🛠️ Installation Steps (इंस्टॉलेशन के कदम)

### Step 1: Project Create करें

```bash
npm create vite@latest react-crud-primereact -- --template react
cd react-crud-primereact
```

### Step 2: सभी Dependencies Install करें

**एक साथ सभी packages install करें:**

```bash
npm install react-hook-form yup @hookform/resolvers react-router-dom axios json-server primereact primeicons primeflex
```

**या एक-एक करके:**

```bash
# Form handling
npm install react-hook-form yup @hookform/resolvers

# Routing
npm install react-router-dom

# API calls
npm install axios

# Fake API server
npm install json-server

# PrimeReact UI
npm install primereact primeicons primeflex
```

---

## 🚀 Run karne ka tarika

### Terminal 1: JSON Server चलाएं

```bash
npx json-server --watch db.json --port 5000
```

यह `http://localhost:5000` पर fake API server चालू कर देगा।

### Terminal 2: React App चलाएं

```bash
npm run dev
```

यह `http://localhost:5173` पर आपका React app चालू कर देगा।

---

## 📝 Files का काम क्या है?

### 1. `db.json` - Fake Database
- JSON Server के लिए data file
- यहां users का data store होता है

### 2. `src/api/axios.js` - API Configuration
- Axios setup
- Base URL (`http://localhost:5000`)
- सभी API calls यहां से होती हैं

### 3. `src/components/Header.jsx` - Header Component
- हर page पर दिखने वाला header
- "Users CRUD" title

### 4. `src/layout/MainLayout.jsx` - Layout Wrapper
- Header + page content को wrap करता है
- React Router के `<Outlet />` का use

### 5. `src/pages/UserList.jsx` - Users List Page
- सभी users की list दिखाता है
- Search, filter, pagination
- Edit और Delete buttons

### 6. `src/pages/AddEditUser.jsx` - Add/Edit Form
- नए user add करने का form
- Existing user edit करने का form
- Form validation (Yup)

### 7. `src/validations/validationSchema.js` - Validation Rules
- Yup schema for form validation
- Name, email, age की validation

### 8. `src/App.jsx` - Main App + Routing
- React Router setup
- सभी routes का configuration

### 9. `src/main.jsx` - Entry Point
- PrimeReact CSS files import
- React app को DOM में render

---

## 🎯 Features (विशेषताएं)

✅ **Create** - नए users add करें  
✅ **Read** - Users की list देखें  
✅ **Update** - Existing users edit करें  
✅ **Delete** - Users delete करें  
✅ **Search** - Name, email, age से search  
✅ **Filter** - हर column में filter  
✅ **Pagination** - 5 records per page  
✅ **Sorting** - Columns को sort करें  
✅ **Validation** - Form validation (Yup)

---

## 📖 PrimeReact Components Used

1. **DataTable** - Users की table
2. **Column** - Table columns
3. **Button** - Add, Edit, Delete buttons
4. **InputText** - Form input fields
5. **Toast** - Success/error messages (optional)
6. **ConfirmDialog** - Delete confirmation (optional)

---

## 🔗 Important Links

- PrimeReact Docs: https://primereact.org/
- React Router Docs: https://reactrouter.com/
- React Hook Form: https://react-hook-form.com/
- Yup Validation: https://github.com/jquense/yup
- Axios: https://axios-http.com/

---

## ⚠️ Common Errors & Solutions

### Error 1: "Cannot find module 'primereact'"
**Solution:** PrimeReact install करें
```bash
npm install primereact primeicons primeflex
```

### Error 2: JSON Server not running
**Solution:** पहले terminal में JSON server चलाएं
```bash
npx json-server --watch db.json --port 5000
```

### Error 3: CORS error
**Solution:** `axios.js` में base URL check करें - `http` (not `https`)

---

## 📞 Help & Support

अगर कोई problem आए तो:
1. Console में error check करें (F12)
2. JSON server चल रहा है check करें (`localhost:5000`)
3. सभी files सही location पर हैं check करें

---

**Happy Coding! 🎉**
