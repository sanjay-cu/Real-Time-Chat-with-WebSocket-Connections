import React, { useState } from 'react';
import { Button, TextField, Container, Card } from '@mui/material';

function Login({ setUsername }) {
  const [name, setName] = useState('');

  const handleEnter = () => {
    if (name.trim()) {
      setUsername(name);
    }
  };

  return (
    <div style={{ backgroundColor: '#87CEFA', minHeight: '100vh' }}>
      <Container style={{ paddingTop: '150px' }}>
        
        <h1 style={{ textAlign: 'center', fontStyle: 'italic' }}>
          Real-Time Chat App
        </h1>

        <Card sx={{
          padding: 4,
          marginTop: 5,
          borderRadius: '15px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
          textAlign: 'center'
        }}>
          <TextField
            label="Enter Username"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <br /><br />

          <Button variant="contained" fullWidth onClick={handleEnter}>
            Enter Chat
          </Button>
        </Card>
      </Container>
    </div>
  );
}

export default Login;