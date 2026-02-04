// 📁 File: src/pages/UserList.jsx
// 🎯 Purpose: Users ki list dikhana - READ operation

// React hooks import kar rahe hain
import { useState, useEffect } from 'react';

// React Router se useNavigate import kar rahe hain (navigation ke liye)
import { useNavigate } from 'react-router-dom';

// PrimeReact components import kar rahe hain
import { DataTable } from 'primereact/datatable';  // Table component
import { Column } from 'primereact/column';        // Table columns
import { Button } from 'primereact/button';        // Buttons

// Axios instance import kar rahe hain (API calls ke liye)
import api from '../api/axios';

export default function UserList() {
  // State: users ka data store karne ke liye
  const [users, setUsers] = useState([]);
  
  // Navigate function - doosre pages par jane ke liye
  const navigate = useNavigate();
  
  // useEffect - jab component load ho tab data fetch karo
  useEffect(() => {
    fetchUsers();  // Function call karenge
  }, []); // Empty array = sirf ek baar run hoga (jab component mount ho)
  
  // Function: API se users ka data fetch karna
  const fetchUsers = async () => {
    try {
      // GET request - axios se data la rahe hain
      const response = await api.get('/users');
      
      // Console mein dekh sakte hain kya data aa raha hai
      console.log('Response:', response);
      
      // Data ko state mein set kar rahe hain
      // response.data mein actual users array hai
      setUsers(response.data);
      
    } catch (error) {
      // Agar error aaye to console mein dikhao
      console.error('Error fetching users:', error);
    }
  };
  
  // Function: Edit button click hone par
  const handleEdit = (rowData) => {
    // Edit page par navigate karo with user ID
    // Example: /edit/1, /edit/2, etc.
    navigate(`/edit/${rowData.id}`);
  };
  
  // Function: Delete button click hone par
  const handleDelete = async (rowData) => {
    // Confirm karo pehle
    if (window.confirm('Kya aap is user ko delete karna chahte hain?')) {
      try {
        // DELETE request - user ko delete karo
        await api.delete(`/users/${rowData.id}`);
        
        // Success message
        alert('User successfully delete ho gaya!');
        
        // List ko refresh karo (updated data fetch karo)
        fetchUsers();
        
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('User delete karne mein error aaya!');
      }
    }
  };
  
  // Template: Action buttons (Edit aur Delete)
  // Har row mein ye buttons dikhenge
  const actionTemplate = (rowData) => {
    return (
      <>
        {/* Edit button */}
        <Button 
          icon="pi pi-pencil"           // Pencil icon
          className="p-button-sm p-button-warning mr-2"  // Small size, warning color, margin-right
          onClick={() => handleEdit(rowData)}   // Click par edit function call
        />
        
        {/* Delete button */}
        <Button 
          icon="pi pi-trash"            // Trash icon
          className="p-button-sm p-button-danger"  // Small size, danger color
          onClick={() => handleDelete(rowData)}    // Click par delete function call
        />
      </>
    );
  };
  
  return (
    <div>
      {/* Header: Heading aur Add button */}
      <div className="flex justify-content-between mb-2">
        {/* Add User button - right side mein */}
        <div></div>  {/* Empty div for spacing */}
        
        <Button 
          label="Add User"              // Button ka text
          icon="pi pi-plus"              // Plus icon
          size="small"                   // Small size
          onClick={() => navigate('/add')}  // Add page par navigate karo
        />
      </div>
      
      {/* DataTable: Users ki list */}
      <DataTable 
        value={users}                  // Data source - users array
        stripedRows                    // Alternate row colors (gray/white)
        paginator                      // Pagination enable karo
        rows={5}                       // Har page par 5 rows
        size="small"                   // Table size small
        showGridlines                  // Vertical lines dikha do
        filterDisplay="row"            // Har column mein filter row
      >
        {/* Name column */}
        <Column 
          field="name"                 // Data field ka naam
          header="Name"                // Column heading
          filter                       // Filter enable karo
          filterPlaceholder="Search"   // Filter box ka placeholder
          sortable                     // Sort enable karo
        />
        
        {/* Username column */}
        <Column 
          field="username" 
          header="Username" 
          filter 
          filterPlaceholder="Search" 
          sortable 
        />
        
        {/* Email column */}
        <Column 
          field="email" 
          header="Email" 
          filter 
          filterPlaceholder="Search" 
          sortable 
        />
        
        {/* Age column */}
        <Column 
          field="age" 
          header="Age" 
          filter 
          filterPlaceholder="Search" 
          sortable 
        />
        
        {/* Action column - Edit aur Delete buttons */}
        <Column 
          header="Actions"             // Column heading
          body={actionTemplate}        // Custom template function
          style={{ width: '13%' }}     // Column width
        />
      </DataTable>
    </div>
  );
}

/*
💡 Important Points:

1. Data Flow:
   - useEffect run hota hai → fetchUsers() call hota hai
   - API se data aata hai → setUsers() se state update hota hai
   - State update hone par component re-render hota hai
   - DataTable mein updated data dikhai deta hai

2. DataTable Features:
   - stripedRows: Alternate colors
   - paginator: Pages mein divide karo
   - rows={5}: Har page par 5 users
   - filter: Har column mein search
   - sortable: Click karke sort karo

3. Buttons:
   - Add User: Navigate to /add page
   - Edit: Navigate to /edit/:id page
   - Delete: API call karke user delete karo

4. PrimeFlex Classes:
   - flex: Flexbox layout
   - justify-content-between: Space between items
   - mb-2: Margin bottom 2
   - mr-2: Margin right 2
   - p-button-sm: Small button
   - p-button-warning: Orange color
   - p-button-danger: Red color
*/