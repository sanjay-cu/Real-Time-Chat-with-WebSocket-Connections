import React, { useState } from 'react';
import Login from './Login';
import Chat from './Chat';

function App() {
  const [username, setUsername] = useState('');

  return (
    <>
      {!username ? (
        <Login setUsername={setUsername} />
      ) : (
        <Chat username={username} />
      )}
    </>
  );
}

export default App;