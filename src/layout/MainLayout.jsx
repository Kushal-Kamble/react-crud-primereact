// 📁 File: src/layout/MainLayout.jsx
// 🎯 Purpose: Main layout - Header + page content ko wrap karta hai

// React ko import kar rahe hain
import React from 'react';

// React Router se Outlet import kar rahe hain
// Outlet = jahan page ka content aayega
import { Outlet } from 'react-router-dom';

// Header component import kar rahe hain
import Header from '../components/Header';

// MainLayout component
export default function MainLayout() {
  return (
    <>
      {/* Sabse pehle Header */}
      <Header />
      
      {/* Page ka main content - padding de rahe hain */}
      <div className="p-4">
        {/* Outlet - yahan different pages ka content aayega
            - HomePage par: UserList component
            - Add page par: AddEditUser component  
            - Edit page par: AddEditUser component
        */}
        <Outlet />
      </div>
    </>
  );
}

/*
💡 Ye kaise kaam karta hai:

1. React Router mein hum ye layout use karte hain:
   
   <Route element={<MainLayout />}>
     <Route path="/" element={<UserList />} />
     <Route path="/add" element={<AddEditUser />} />
     <Route path="/edit/:id" element={<AddEditUser />} />
   </Route>

2. Jab bhi koi page khulta hai:
   - Header top par rahega (fixed)
   - <Outlet /> ki jagah us page ka component aayega

3. Example:
   - "/" par jaane par: Header + UserList
   - "/add" par jaane par: Header + AddEditUser
   - "/edit/1" par jaane par: Header + AddEditUser (with id=1)
*/