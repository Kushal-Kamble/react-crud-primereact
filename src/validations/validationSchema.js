// 📁 File: src/validations/validationSchema.js
// 🎯 Purpose: Form validation rules - Yup library ka use

// Yup library ko import kar rahe hain
import * as Yup from 'yup';

// Validation schema - form fields ke liye rules
export const userValidationSchema = Yup.object().shape({
  
  // Name field validation
  name: Yup.string()
    .required('Name zaruri hai')              // Required field
    .min(2, 'Name kam se kam 2 characters ka hona chahiye')  // Minimum length
    .max(50, 'Name 50 characters se zyada nahi hona chahiye'), // Maximum length
  
  // Username field validation
  username: Yup.string()
    .required('Username zaruri hai')
    .min(3, 'Username kam se kam 3 characters ka hona chahiye')
    .max(20, 'Username 20 characters se zyada nahi hona chahiye')
    .matches(
      /^[a-zA-Z0-9_]+$/,                     // Only alphanumeric and underscore
      'Username mein sirf letters, numbers aur underscore (_) ho sakte hain'
    ),
  
  // Email field validation
  email: Yup.string()
    .required('Email zaruri hai')
    .email('Valid email address daalein'),   // Must be valid email format
  
  // Age field validation
  age: Yup.number()
    .required('Age zaruri hai')
    .positive('Age positive number honi chahiye')     // Must be positive
    .integer('Age poori number honi chahiye')         // Must be integer
    .min(1, 'Age kam se kam 1 honi chahiye')          // Minimum value
    .max(120, 'Age 120 se zyada nahi ho sakti')       // Maximum value
    .typeError('Age number honi chahiye')             // Must be a number
});

/*
💡 Kaise use karein:

1. React Hook Form ke saath integrate karna:

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { userValidationSchema } from '../validations/validationSchema';

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: yupResolver(userValidationSchema)
});

2. Form submit hone par:
   - Agar sab fields valid hain: form submit hoga
   - Agar koi field invalid hai: error message dikhai dega

3. Error messages display karna:
   {errors.name && <small>{errors.name.message}</small>}
*/