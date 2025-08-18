import React, { useState } from 'react';
import UserForm from './components/UserForm';
import UserCards from './components/UserCards';
import { Container, Typography } from '@mui/material';

export default function App() {
  const [users, setUsers] = useState([]);

  const addUser = (userData) => {
    setUsers(prev => [...prev, userData]);
  };

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        User Form
      </Typography>
      <UserForm onAddUser={addUser} />
      <UserCards users={users} />
    </Container>
  );
}
