// 📁 File: src/main.jsx
// 🎯 Purpose: React app ka entry point - yahan se app start hota hai

// React aur ReactDOM import kar rahe hain
import React from 'react';
import ReactDOM from 'react-dom/client';

// Main App component import kar rahe hain
import App from './App.jsx';

// ========================================
// PrimeReact CSS Files Import
// ========================================

// 1. PrimeReact Core CSS - sabse important file
//    Isme sare components ki main CSS hai
import 'primereact/resources/primereact.min.css';

// 2. PrimeReact Theme - website ka look & feel
//    Different themes available hain:
//    - lara-light-blue (currently using)
//    - lara-dark-blue
//    - bootstrap4-light-blue
//    - etc.
import 'primereact/resources/themes/lara-light-blue/theme.css';

// 3. PrimeIcons - icons ki CSS
//    Buttons aur UI mein icons dikhane ke liye
import 'primeicons/primeicons.css';

// 4. PrimeFlex - CSS utility classes
//    Bootstrap jaise classes (flex, grid, margin, padding, etc.)
import 'primeflex/primeflex.css';

// ========================================
// React App ko DOM mein Render karna
// ========================================

// Root element ko target kar rahe hain (index.html mein <div id="root">)
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode - development mode mein extra warnings aur checks
  <React.StrictMode>
    {/* App component render karo */}
    <App />
  </React.StrictMode>
);

/*
💡 CSS Import Order Important Hai:

1. primereact.min.css - sabse pehle (core styles)
2. theme.css - uske baad (theme colors)
3. primeicons.css - icons
4. primeflex.css - utility classes

Agar order galat ho to styles sahi se apply nahi honge!

💡 Different Themes Try Karna:

Agar aapko doosra theme use karna hai:

// Light themes:
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/themes/bootstrap4-light-blue/theme.css';

// Dark themes:
import 'primereact/resources/themes/lara-dark-blue/theme.css';
import 'primereact/resources/themes/lara-dark-indigo/theme.css';

💡 PrimeFlex Classes Examples:

- Layout: flex, grid, block, inline
- Spacing: p-2 (padding), m-2 (margin), mb-3 (margin-bottom)
- Colors: p-button-success, p-button-danger, p-error
- Alignment: justify-content-between, align-items-center
- Size: w-full, h-full
- Gap: gap-2, gap-3

💡 PrimeIcons Usage:

<Button icon="pi pi-check" />    // Checkmark icon
<Button icon="pi pi-times" />    // Cross icon
<Button icon="pi pi-plus" />     // Plus icon
<Button icon="pi pi-pencil" />   // Pencil icon
<Button icon="pi pi-trash" />    // Trash icon

More icons: https://primereact.org/icons
*/