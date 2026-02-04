// 📁 File: src/components/Header.jsx
// 🎯 Purpose: Header component - har page par dikhai dega

// React ko import kar rahe hain
import React from 'react';

// Header component - functional component hai
export default function Header() {
  return (
    // Main header div
    // Inline style se background color laga rahe hain
    <div 
      style={{ 
        backgroundColor: 'var(--indigo-700)',  // PrimeReact ka color variable
        color: 'white',                         // Text color white
        padding: '1rem'                         // Padding around the text
      }}
    >
      {/* Heading - Users CRUD */}
      <h2 style={{ margin: 0 }}>
        Users CRUD
      </h2>
    </div>
  );
}

/*
💡 Kaise use karein:

1. Kisi bhi file mein import karein:
   import Header from './components/Header';

2. JSX mein use karein:
   <Header />

3. Is component ko hum MainLayout.jsx mein use kar rahe hain
   Taaki har page par header dikhai de
*/