// 📁 File: src/pages/AddEditUser.jsx
// 🎯 Purpose: User add/edit karna - CREATE aur UPDATE operations

// React hooks import kar rahe hain
import { useEffect } from 'react';

// React Router hooks import kar rahe hain
import { useNavigate, useParams } from 'react-router-dom';

// React Hook Form import kar rahe hain
import { useForm } from 'react-hook-form';

// Yup resolver import kar rahe hain (validation ke liye)
import { yupResolver } from '@hookform/resolvers/yup';

// PrimeReact components import kar rahe hain
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';

// Axios instance import kar rahe hain
import api from '../api/axios';

// Validation schema import kar rahe hain
import { userValidationSchema } from '../validations/validationSchema';

export default function AddEditUser() {
  // useParams - URL se ID nikaalne ke liye
  // Example: /edit/5 ho to { id: "5" } milega
  const { id } = useParams();
  
  // useNavigate - doosre pages par jane ke liye
  const navigate = useNavigate();
  
  // React Hook Form setup
  const {
    register,      // Input fields ko register karna
    handleSubmit,  // Form submit handle karna
    formState: { errors },  // Validation errors
    setValue,      // Field ki value set karna (edit mode mein)
    reset          // Form ko reset karna
  } = useForm({
    // Yup validation schema use kar rahe hain
    resolver: yupResolver(userValidationSchema)
  });
  
  // useEffect - agar edit mode hai to existing data load karo
  useEffect(() => {
    // Agar ID hai to edit mode hai, data fetch karo
    if (id) {
      fetchUserData();
    }
  }, [id]); // Jab ID change ho tab run karo
  
  // Function: Existing user ka data fetch karna (Edit mode ke liye)
  const fetchUserData = async () => {
    try {
      // GET request - specific user ka data laao
      const response = await api.get(`/users/${id}`);
      const userData = response.data;
      
      // Console mein dekho kya data aaya
      console.log('User Data:', userData);
      
      // Form fields mein values set karo
      setValue('name', userData.name);
      setValue('username', userData.username);
      setValue('email', userData.email);
      setValue('age', userData.age);
      
    } catch (error) {
      console.error('Error fetching user:', error);
      alert('User ka data load karne mein error aaya!');
    }
  };
  
  // Function: Form submit hone par (Add ya Update)
  const onSubmit = async (data) => {
    try {
      // Agar ID hai to UPDATE, nahi to CREATE
      if (id) {
        // PUT request - existing user update karo
        await api.put(`/users/${id}`, data);
        alert('User successfully update ho gaya!');
      } else {
        // POST request - naya user add karo
        await api.post('/users', data);
        alert('User successfully add ho gaya!');
      }
      
      // Form reset karo
      reset();
      
      // Home page par wapas jao
      navigate('/');
      
    } catch (error) {
      console.error('Error saving user:', error);
      alert('User save karne mein error aaya!');
    }
  };
  
  return (
    <div className="p-4">
      {/* Page heading */}
      <h2>{id ? 'Edit User' : 'Add User'}</h2>
      
      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="p-fluid">
        
        {/* Name field */}
        <div className="field mb-3">
          <label htmlFor="name">Name *</label>
          <InputText 
            id="name"
            {...register('name')}  // Register field with react-hook-form
            className={errors.name ? 'p-invalid' : ''}  // Error hone par red border
          />
          {/* Error message */}
          {errors.name && (
            <small className="p-error">{errors.name.message}</small>
          )}
        </div>
        
        {/* Username field */}
        <div className="field mb-3">
          <label htmlFor="username">Username *</label>
          <InputText 
            id="username"
            {...register('username')}
            className={errors.username ? 'p-invalid' : ''}
          />
          {errors.username && (
            <small className="p-error">{errors.username.message}</small>
          )}
        </div>
        
        {/* Email field */}
        <div className="field mb-3">
          <label htmlFor="email">Email *</label>
          <InputText 
            id="email"
            type="email"
            {...register('email')}
            className={errors.email ? 'p-invalid' : ''}
          />
          {errors.email && (
            <small className="p-error">{errors.email.message}</small>
          )}
        </div>
        
        {/* Age field */}
        <div className="field mb-3">
          <label htmlFor="age">Age *</label>
          <InputText 
            id="age"
            type="number"
            {...register('age')}
            className={errors.age ? 'p-invalid' : ''}
          />
          {errors.age && (
            <small className="p-error">{errors.age.message}</small>
          )}
        </div>
        
        {/* Buttons */}
        <div className="flex gap-2">
          {/* Save button */}
          <Button 
            type="submit"  // Form submit karega
            label={id ? 'Update' : 'Save'}  // Text based on mode
            icon="pi pi-check"
            className="p-button-success"  // Green color
          />
          
          {/* Cancel button */}
          <Button 
            type="button"  // Normal button (form submit nahi karega)
            label="Cancel"
            icon="pi pi-times"
            className="p-button-secondary"  // Gray color
            onClick={() => navigate('/')}  // Home page par jao
          />
        </div>
      </form>
    </div>
  );
}

/*
💡 Important Points:

1. Add vs Edit Mode:
   - Add Mode: id nahi hai, POST request hogi
   - Edit Mode: id hai, existing data load hoga, PUT request hogi

2. React Hook Form:
   - register(): Input fields ko register karta hai
   - handleSubmit(): Form validation aur submit handle karta hai
   - errors: Validation errors
   - setValue(): Field ki value set karta hai (edit mode)
   - reset(): Form ko reset karta hai

3. Validation:
   - Yup schema use kar rahe hain
   - Agar field invalid hai to red border aur error message

4. API Calls:
   - GET /users/:id → Existing data fetch karna
   - POST /users → Naya user add karna
   - PUT /users/:id → Existing user update karna

5. PrimeFlex Classes:
   - p-fluid: Full width inputs
   - field: Form field wrapper
   - mb-3: Margin bottom 3
   - p-invalid: Invalid input (red border)
   - p-error: Error message (red text)
   - flex: Flexbox layout
   - gap-2: Gap between items

6. Spread Operator {...register('name')}:
   Ye automatically ye sab karta hai:
   - onChange handler
   - onBlur handler
   - value binding
   - name attribute
*/