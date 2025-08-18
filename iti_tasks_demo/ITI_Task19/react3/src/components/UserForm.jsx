import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';

export default function UserForm({ onAddUser }) {
const [formData, setFormData] = useState({ name: '', age: '' });

const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
};

const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.age) return;
    onAddUser(formData);
    setFormData({ name: '', age: '' });
};

return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4 }}>
    <TextField
        label="Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        sx={{ mr: 2 }}
    />
    <TextField
        label="Age"
        name="age"
        type="number"
        value={formData.age}
        onChange={handleChange}
        sx={{ mr: 2 }}
    />
    <Button variant="contained" type="submit">
        Add User
    </Button>
    </Box>
);
}
