import React, { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/')
      .then(res => res.text())
      .then(data => setMessage(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>MERN CI/CD Lab</h1>
      <p>Frontend says: Hello from React!</p>
      <p>Backend says: {message}</p>
    </div>
  );
}

export default App;