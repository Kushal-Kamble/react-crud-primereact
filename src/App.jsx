// 📁 File: src/App.jsx
// 🎯 Purpose: Main app component + React Router setup

// React Router components import kar rahe hain
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Layout aur Pages import kar rahe hain
import MainLayout from './layout/MainLayout';
import UserList from './pages/UserList';
import AddEditUser from './pages/AddEditUser';

export default function App() {
  return (
    // BrowserRouter - React Router enable karta hai
    <BrowserRouter>
      {/* Routes - sare routes yahan define hote hain */}
      <Routes>
        {/* Parent Route - MainLayout (Header + Outlet) */}
        <Route element={<MainLayout />}>
          
          {/* Home Page - "/" */}
          <Route 
            path="/" 
            element={<UserList />} 
          />
          
          {/* Add Page - "/add" */}
          <Route 
            path="/add" 
            element={<AddEditUser />} 
          />
          
          {/* Edit Page - "/edit/:id" */}
          {/* :id = dynamic parameter (1, 2, 3, etc.) */}
          <Route 
            path="/edit/:id" 
            element={<AddEditUser />} 
          />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

/*
💡 Routes kaise kaam karte hain:

1. "/" par jane par:
   → MainLayout render hoga
   → Outlet ki jagah UserList component aayega
   → Result: Header + UserList page

2. "/add" par jane par:
   → MainLayout render hoga
   → Outlet ki jagah AddEditUser component aayega
   → Result: Header + Add Form

3. "/edit/5" par jane par:
   → MainLayout render hoga
   → Outlet ki jagah AddEditUser component aayega
   → useParams() se id = 5 milega
   → Result: Header + Edit Form (with data of user id=5)

💡 Navigation kaise karein:

1. useNavigate hook use karo:
   const navigate = useNavigate();
   navigate('/');       // Home page par jao
   navigate('/add');    // Add page par jao
   navigate('/edit/5'); // Edit page par jao (user id=5)

2. Link component use karo:
   <Link to="/">Home</Link>
   <Link to="/add">Add User</Link>
   <Link to="/edit/5">Edit User 5</Link>

💡 Nested Routes:

Parent Route (MainLayout) ke andar child routes hain:
- "/" (UserList)
- "/add" (AddEditUser)
- "/edit/:id" (AddEditUser)

Ye sab routes Header ke saath render honge
Kyunki MainLayout mein <Outlet /> hai
*/