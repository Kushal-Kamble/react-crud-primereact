# 📚 Complete File Guide (हर File की पूरी जानकारी)

## 📋 Table of Contents

1. [Configuration Files](#configuration-files)
2. [API Setup](#api-setup)
3. [Components](#components)
4. [Layout](#layout)
5. [Pages](#pages)
6. [Validations](#validations)
7. [Main Files](#main-files)

---

## ⚙️ Configuration Files

### 📄 `package.json`
**Location:** Project root folder  
**Purpose:** सभी dependencies और scripts  

**Important Sections:**
```json
{
  "dependencies": {
    "react": "^19.2.0",           // React library
    "react-router-dom": "^7.13.0", // Routing
    "primereact": "^10.9.7",       // UI components
    "axios": "^1.13.3",            // API calls
    "react-hook-form": "^7.71.1",  // Form handling
    "yup": "^1.7.1",               // Validation
    "json-server": "^1.0.0-beta.5" // Fake API
  },
  "scripts": {
    "dev": "vite",                 // Development server
    "build": "vite build"          // Production build
  }
}
```

**Kab Edit Karein:**  
✅ Naya package add karna ho  
❌ Normally edit nahi karna

---

### 📄 `db.json`
**Location:** Project root folder  
**Purpose:** JSON Server ka database (fake API data)

**Structure:**
```json
{
  "users": [                      // Collection name
    {
      "id": 1,                    // Unique ID (auto-increment)
      "name": "John Doe",         // User name
      "username": "johnd",        // Username
      "email": "john@example.com",// Email
      "age": 25                   // Age
    }
  ]
}
```

**API Endpoints (Auto-generated):**
- `GET /users` → Sare users
- `GET /users/1` → User with ID 1
- `POST /users` → Naya user add
- `PUT /users/1` → User 1 update
- `DELETE /users/1` → User 1 delete

**Kab Edit Karein:**  
✅ Initial data change karna ho  
✅ Nayi fields add karni hon  
❌ Runtime par auto-update hota hai

---

## 🔌 API Setup

### 📄 `src/api/axios.js`
**Purpose:** Axios configuration - sari API calls yahan se

**Code Explanation:**
```javascript
import axios from 'axios';

// Axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:5000'  // JSON Server URL
});

export default api;
```

**Usage in other files:**
```javascript
import api from '../api/axios';

// GET request
const response = await api.get('/users');

// POST request  
const response = await api.post('/users', data);

// PUT request
const response = await api.put('/users/1', data);

// DELETE request
const response = await api.delete('/users/1');
```

**Kab Edit Karein:**  
✅ Base URL change karna ho (production mein)  
✅ Headers add karni hon (authentication)  
❌ Normally nahi

---

## 🧩 Components

### 📄 `src/components/Header.jsx`
**Purpose:** Website ka header (har page par)

**Code:**
```javascript
export default function Header() {
  return (
    <div style={{ 
      backgroundColor: 'var(--indigo-700)',
      color: 'white',
      padding: '1rem'
    }}>
      <h2 style={{ margin: 0 }}>Users CRUD</h2>
    </div>
  );
}
```

**Kab Edit Karein:**  
✅ Header text change karna ho  
✅ Logo add karna ho  
✅ Navigation menu add karna ho

**Example - Logo Add Karna:**
```javascript
<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
  <img src="/logo.png" alt="Logo" style={{ height: '40px' }} />
  <h2 style={{ margin: 0 }}>Users CRUD</h2>
</div>
```

---

## 🏗️ Layout

### 📄 `src/layout/MainLayout.jsx`
**Purpose:** Header + page content wrapper

**Code:**
```javascript
import { Outlet } from 'react-router-dom';
import Header from '../components/Header';

export default function MainLayout() {
  return (
    <>
      <Header />
      <div className="p-4">
        <Outlet />  {/* Yahan pages render honge */}
      </div>
    </>
  );
}
```

**Kaise Kaam Karta Hai:**
```
MainLayout
├── Header (fixed top par)
└── <Outlet />
    ├── "/" → UserList
    ├── "/add" → AddEditUser
    └── "/edit/:id" → AddEditUser
```

**Kab Edit Karein:**  
✅ Footer add karna ho  
✅ Sidebar add karna ho  
❌ Normally nahi

---

## 📄 Pages

### 📄 `src/pages/UserList.jsx`
**Purpose:** Users ki list dikhana + Delete

**Main Features:**
1. **Data Fetching** - useEffect se API call
2. **DataTable** - PrimeReact table
3. **Search/Filter** - Har column mein
4. **Pagination** - 5 rows per page
5. **Sort** - Click karke sort
6. **Actions** - Edit aur Delete buttons

**Key Code Sections:**

**1. Data Fetch:**
```javascript
const [users, setUsers] = useState([]);

useEffect(() => {
  fetchUsers();
}, []);

const fetchUsers = async () => {
  const response = await api.get('/users');
  setUsers(response.data);
};
```

**2. DataTable:**
```javascript
<DataTable 
  value={users}      // Data
  paginator          // Pagination
  rows={5}           // 5 per page
  filterDisplay="row" // Filter boxes
>
  <Column field="name" header="Name" filter sortable />
  <Column field="email" header="Email" filter sortable />
</DataTable>
```

**3. Delete:**
```javascript
const handleDelete = async (rowData) => {
  if (window.confirm('Delete?')) {
    await api.delete(`/users/${rowData.id}`);
    fetchUsers();  // Refresh list
  }
};
```

**Kab Edit Karein:**  
✅ Columns add/remove karne hon  
✅ Rows per page change karna ho  
✅ Search functionality customize karni ho

---

### 📄 `src/pages/AddEditUser.jsx`
**Purpose:** User add/edit form

**Main Features:**
1. **Dual Mode** - Add aur Edit dono
2. **Form Validation** - Yup schema
3. **React Hook Form** - Easy form handling
4. **Auto-populate** - Edit mode mein data load

**Key Code Sections:**

**1. Mode Detection:**
```javascript
const { id } = useParams();  // URL se ID

// id hai to Edit mode, nahi to Add mode
if (id) {
  // Edit mode - data fetch karo
  fetchUserData();
}
```

**2. Form Setup:**
```javascript
const { register, handleSubmit, formState: { errors }, setValue } = useForm({
  resolver: yupResolver(userValidationSchema)
});
```

**3. Submit:**
```javascript
const onSubmit = async (data) => {
  if (id) {
    await api.put(`/users/${id}`, data);  // Update
  } else {
    await api.post('/users', data);        // Create
  }
  navigate('/');  // Home page par jao
};
```

**4. Input Fields:**
```javascript
<InputText 
  {...register('name')}           // Register field
  className={errors.name ? 'p-invalid' : ''}  // Error styling
/>
{errors.name && <small className="p-error">{errors.name.message}</small>}
```

**Kab Edit Karein:**  
✅ Nayi fields add karni hon  
✅ Validation rules change karne hon  
✅ Form layout change karna ho

---

## ✅ Validations

### 📄 `src/validations/validationSchema.js`
**Purpose:** Form validation rules (Yup)

**Code:**
```javascript
export const userValidationSchema = Yup.object().shape({
  name: Yup.string()
    .required('Name zaruri hai')
    .min(2, 'Kam se kam 2 characters'),
  
  username: Yup.string()
    .required('Username zaruri hai')
    .matches(/^[a-zA-Z0-9_]+$/, 'Sirf letters, numbers, underscore'),
  
  email: Yup.string()
    .required('Email zaruri hai')
    .email('Valid email chahiye'),
  
  age: Yup.number()
    .required('Age zaruri hai')
    .min(1, 'Minimum 1')
    .max(120, 'Maximum 120')
});
```

**Validation Rules:**
- `required()` - Field zaruri hai
- `min()` - Minimum length/value
- `max()` - Maximum length/value
- `email()` - Email format
- `matches()` - Regex pattern
- `number()` - Number type

**Kab Edit Karein:**  
✅ Nayi fields ki validation add karni ho  
✅ Rules change karne hon (min/max)  
✅ Error messages customize karne hon

---

## 🎯 Main Files

### 📄 `src/App.jsx`
**Purpose:** Routing setup

**Code:**
```javascript
<BrowserRouter>
  <Routes>
    <Route element={<MainLayout />}>
      <Route path="/" element={<UserList />} />
      <Route path="/add" element={<AddEditUser />} />
      <Route path="/edit/:id" element={<AddEditUser />} />
    </Route>
  </Routes>
</BrowserRouter>
```

**Routes:**
- `/` → Home (UserList)
- `/add` → Add form
- `/edit/1` → Edit form (user 1)

**Kab Edit Karein:**  
✅ Naye pages add karne hon  
✅ Routes change karne hon

---

### 📄 `src/main.jsx`
**Purpose:** App entry point + CSS imports

**Code:**
```javascript
import 'primereact/resources/primereact.min.css';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
);
```

**CSS Order Important:**
1. primereact.min.css - Core
2. theme.css - Colors
3. primeicons.css - Icons
4. primeflex.css - Utilities

**Kab Edit Karein:**  
✅ Theme change karna ho  
❌ CSS order nahi badalna!

---

## 🎨 PrimeFlex Classes Cheat Sheet

### Spacing:
- `p-2` → padding (all sides)
- `pt-2`, `pr-2`, `pb-2`, `pl-2` → padding (specific side)
- `m-2` → margin (all sides)
- `mb-3` → margin-bottom

### Layout:
- `flex` → display: flex
- `justify-content-between` → space between
- `align-items-center` → vertical center
- `gap-2` → gap between flex items

### Size:
- `w-full` → width: 100%
- `h-full` → height: 100%

### Colors (Buttons):
- `p-button-success` → Green
- `p-button-danger` → Red
- `p-button-warning` → Orange
- `p-button-secondary` → Gray

### Form:
- `p-fluid` → Full width inputs
- `p-invalid` → Red border (error)
- `p-error` → Red text (error message)

---

**Happy Coding! 🚀**
