import React, { useEffect, useState, useRef } from 'react';
import { socket } from './socket';
import { Button, TextField, Card } from '@mui/material';

function Chat({ username }) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [typing, setTyping] = useState('');

  const bottomRef = useRef();

  useEffect(() => {
    socket.emit('join', username);

    socket.on('message', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    socket.on('users', (users) => {
      setUsers(users);
    });

    socket.on('typing', (user) => {
      setTyping(`${user} is typing...`);
    });

    socket.on('stopTyping', () => {
      setTyping('');
    });

    return () => {
      socket.off('message');
      socket.off('users');
      socket.off('typing');
      socket.off('stopTyping');
    };
  }, [username]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = () => {
    if (message.trim()) {
      socket.emit('sendMessage', {
        user: username,
        text: message
      });
      setMessage('');
      socket.emit('stopTyping');
    }
  };

  return (
    <div style={{ backgroundColor: '#87CEFA', minHeight: '100vh', padding: '20px' }}>

      <h1 style={{ textAlign: 'center', fontStyle: 'italic' }}>
        Welcome, {username}
      </h1>

      {/* USERS */}
      <Card sx={{ padding: 2, marginBottom: 2, borderRadius: '15px', boxShadow: 3 }}>
        <h3>Online Users</h3>
        {users.map(u => (
          <span key={u.id} style={{
            marginRight: '10px',
            padding: '5px 10px',
            background: '#1976d2',
            color: '#fff',
            borderRadius: '10px'
          }}>
            {u.username}
          </span>
        ))}
      </Card>

      {/* MESSAGES */}
      <Card sx={{ height: '350px', overflowY: 'auto', padding: 2, borderRadius: '15px', boxShadow: 3 }}>
        {messages.map((m, i) => {
          const isMe = m.user === username;

          return (
            <div key={i} style={{
              display: 'flex',
              justifyContent: isMe ? 'flex-end' : 'flex-start',
              marginBottom: '10px'
            }}>
              <div style={{
                background: isMe ? '#1976d2' : '#e0e0e0',
                color: isMe ? '#fff' : '#000',
                padding: '10px',
                borderRadius: '15px',
                maxWidth: '60%'
              }}>
                <strong>{m.user}</strong><br />
                {m.text}
                <div style={{ fontSize: '10px' }}>{m.time}</div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef}></div>
      </Card>

      <p style={{ fontStyle: 'italic' }}>{typing}</p>

      <TextField
        fullWidth
        placeholder="Type message..."
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          socket.emit('typing', username);
        }}
      />

      <br /><br />

      <Button variant="contained" fullWidth onClick={sendMessage}>
        Send
      </Button>
    </div>
  );
}

export default Chat;