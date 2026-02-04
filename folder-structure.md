Folder Structure


react-crud-system/
├── db.json                          # JSON Server database
├── package.json                     # Dependencies
├── README.md                        # Complete guide (Hindi)
├── QUICK_START.md                   # Quick reference
├── FILE_EXPLANATIONS_PART1.md       # Detailed explanations
└── src/
    ├── api/
    │   └── axios.js                # ⚙️ API configuration
    ├── components/
    │   └── Header.jsx              # 📌 Header component
    ├── layout/
    │   └── MainLayout.jsx          # 🏗️ Main layout
    ├── pages/
    │   ├── UserList.jsx           # 📋 Users list (READ + DELETE)
    │   └── AddEditUser.jsx        # ✏️ Add/Edit form (CREATE + UPDATE)
    ├── validations/
    │   └── validationSchema.js    # ✅ Yup validation
    ├── App.jsx                     # 🎯 Main app + routing
    └── App.css                     # 🎨 Custom styles




npm i json-server primereact axios yup react-hook-form @hookform/resolvers react-router-dom primeicons primeflex


🚀 कैसे चलाएं:
Step 1: Install करें
cd react-crud-system
npm install
Step 2: दो Terminals खोलें
Terminal 1 - JSON Server:
npm run server
npm json-server --watch db.json --port 5000
→ http://localhost:5000 पर चलेगा
Terminal 2 - React App:
npm run dev
```
→ `http://localhost:5173` पर चलेगा

### Step 3: Browser में खोलें
```
http://localhost:5173
✨ Features:
CRUD Operations:

✅ C - Create (नया user add)
✅ R - Read (सभी users की list)
✅ U - Update (user edit)
✅ D - Delete (user remove)

Extra Features:

🔍 Search - Name, username, email, age से
⬆️⬇️ Sorting - सभी columns में
📄 Pagination - 5 users per page
✅ Validation - Yup के साथ complete
📱 Responsive - Mobile friendly
🎨 Beautiful UI - Bootstrap 5 + Icons

📚 Documentation Files:

README.md - Complete detailed guide
QUICK_START.md - तुरंत शुरू करने के लिए
FILE_EXPLANATIONS_PART1.md - हर file का detailed explanation

🎯 सभी Files में Comments हैं:

हर line का purpose explain किया है
Hindi comments के साथ
Bootstrap classes का meaning
Code examples के साथ



*********************************************************************************


📁 Folder Structure (फोल्डर संरचना)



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




🛠️ Installation Steps

Step 1: Project Create करें

npm create vite@latest react-crud-primereact -- --template react

cd react-crud-primereact



**********************************************************************************


Step 2: सभी Dependencies Install करें
एक साथ सभी packages install करें:


npm install react-hook-form yup @hookform/resolvers react-router-dom axios json-server primereact primeicons primeflex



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




*******************************************************************************************************************


🚀 Run karne ka tarika
Terminal 1: JSON Server चलाएं

npx json-server --watch db.json --port 5000
यह http://localhost:5000 पर fake API server चालू कर देगा।



*******************************************************************************************************************

Terminal 2: React App चलाएं


npm run dev
यह http://localhost:5173 पर आपका React app चालू कर देगा।


*******************************************************************************************************************

📝 Files का काम क्या है?
1. db.json - Fake Database

JSON Server के लिए data file
यहां users का data store होता है

2. src/api/axios.js - API Configuration

Axios setup
Base URL (http://localhost:5000)
सभी API calls यहां से होती हैं

3. src/components/Header.jsx - Header Component

हर page पर दिखने वाला header
"Users CRUD" title

4. src/layout/MainLayout.jsx - Layout Wrapper

Header + page content को wrap करता है
React Router के <Outlet /> का use

5. src/pages/UserList.jsx - Users List Page

सभी users की list दिखाता है
Search, filter, pagination
Edit और Delete buttons

6. src/pages/AddEditUser.jsx - Add/Edit Form

नए user add करने का form
Existing user edit करने का form
Form validation (Yup)

7. src/validations/validationSchema.js - Validation Rules

Yup schema for form validation
Name, email, age की validation

8. src/App.jsx - Main App + Routing

React Router setup
सभी routes का configuration

9. src/main.jsx - Entry Point

PrimeReact CSS files import
React app को DOM में render


🎯 Features (विशेषताएं)
✅ Create - नए users add करें
✅ Read - Users की list देखें
✅ Update - Existing users edit करें
✅ Delete - Users delete करें
✅ Search - Name, email, age से search
✅ Filter - हर column में filter
✅ Pagination - 5 records per page
✅ Sorting - Columns को sort करें
✅ Validation - Form validation (Yup)

📖 PrimeReact Components Used

DataTable - Users की table
Column - Table columns
Button - Add, Edit, Delete buttons
InputText - Form input fields
Toast - Success/error messages (optional)
ConfirmDialog - Delete confirmation (optional)


🔗 Important Links

PrimeReact Docs: https://primereact.org/
React Router Docs: https://reactrouter.com/
React Hook Form: https://react-hook-form.com/
Yup Validation: https://github.com/jquense/yup
Axios: https://axios-http.com/


⚠️ Common Errors & Solutions
Error 1: "Cannot find module 'primereact'"
Solution: PrimeReact install करें


npm install primereact primeicons primeflex

*******************************************************************************************************************


Error 2: JSON Server not running
Solution: पहले terminal में JSON server चलाएं


npx json-server --watch db.json --port 5000


Error 3: CORS error
Solution: axios.js में base URL check करें - http (not https)


📞 Help & Support
अगर कोई problem आए तो:

Console में error check करें (F12)
JSON server चल रहा है check करें (localhost:5000)
सभी files सही location पर हैं check करें


*******************************************************************************************************************

⚡ Quick Start Guide


🚀 Setup Steps (बिल्कुल आसान)
Step 1: Project Setup


# Terminal kholo aur ye commands run karo:

# 1. Project folder mein jao
cd react-crud-primereact

# 2. Sare packages install karo
npm install




*******************************************************************************************************************

Step 2: JSON Server Start Karo

# Naya terminal kholo (पहला terminal)
# Is command se fake API server chalu hoga

npx json-server --watch db.json --port 5000



*******************************************************************************************************************

✅ Success Message Dikhna Chahiye:


Resources
http://localhost:5000/users



*******************************************************************************************************************

Step 3: React App Start Karo



# Doosra terminal kholo (दूसरा terminal)  
# Is command se React app chalu hoga

npm run dev



*******************************************************************************************************************

✅ Success Message Dikhna Chahiye:


VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/




*******************************************************************************************************************


Step 4: Browser Mein Kholo


http://localhost:5173



*******************************************************************************************************************

📂 Konsi File Mein Kya Hai?
🔧 Configuration Files
package.jsonDependencies listSare packages ki list

db.jsonFake databaseJSON Server ka data 



*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************
*******************************************************************************************************************