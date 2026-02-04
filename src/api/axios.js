// 📁 File: src/api/axios.js
// 🎯 Purpose: Axios configuration - API calls ke liye base setup

// Axios library ko import kar rahe hain
import axios from 'axios';

// Axios instance create kar rahe hain with custom configuration
const api = axios.create({
  // Base URL - yahan se sari API calls hongi
  // JSON Server localhost:5000 par chal raha hai
  baseURL: 'http://localhost:5000'
  
  // Note: https NAHI likhna! Local development mein http use hota hai
  // Agar https likhenge to error aayega
});

// Is axios instance ko export kar rahe hain
// Taaki doosri files mein use kar sakein
export default api;

/* 
💡 Kaise use karein:

1. Kisi bhi file mein import karein:
   import api from '../api/axios';

2. GET request (data padhne ke liye):
   const response = await api.get('/users');

3. POST request (naya data add karne ke liye):
   const response = await api.post('/users', userData);

4. PUT request (data update karne ke liye):
   const response = await api.put('/users/1', updatedData);

5. DELETE request (data delete karne ke liye):
   const response = await api.delete('/users/1');
*/