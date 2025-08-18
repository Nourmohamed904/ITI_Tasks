import React from 'react';
import { Card, CardContent, Typography, Grid } from '@mui/material';

export default function UserCards({ users }) {
return (
    <Grid container spacing={2}>
    {users.map((user, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
        <Card>
            <CardContent>
            <Typography variant="h6">Name: {user.name}</Typography>
            <Typography variant="body1">Age: {user.age}</Typography>
            </CardContent>
        </Card>
        </Grid>
    ))}
    </Grid>
);
}
