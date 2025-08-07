import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const HomeScreen = () => {
  const [message, setMessage] = useState('');
  const navigate=useNavigate();

  const handleLogin=()=>{
     navigate('/login');
  }
  const handleSignup=()=>{
    navigate('signup');
  }

  useEffect(() => {
    axios.get('http://localhost:5000/api/hello')
    // axios.get('https://acvgbbgn.com/api/hello')

      .then(res => setMessage(res.data.message))
      .catch(err => console.error(err));
  }, []);

  return (
    <>
      <p>Welcome to Home Screen..</p>
      <p>{message}</p>
      <button  onClick={handleLogin}>Login</button>
      <button onClick={handleSignup}>Signup</button>
    </>
  );
};

export default HomeScreen;
