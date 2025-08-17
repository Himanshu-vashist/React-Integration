// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';

// const HomeScreen = () => {
//   const [message, setMessage] = useState('');
//   const navigate=useNavigate();

//   const handleLogin=()=>{
//      navigate('/login');
//   }
//   const handleSignup=()=>{
//     navigate('signup');
//   }

//   useEffect(() => {
//     axios.get('http://localhost:5000/hello/api/')
//     // axios.get('https://acvgbbgn.com/api/hello')

//       .then(res => setMessage(res.data.message))
//       .catch(err => console.error(err));
//   }, []);

//   return (
//     <>
//       <p>Welcome to Home Screen..</p>
//       <p>{message}</p>
//       <button  onClick={handleLogin}>Login</button>
//       <button onClick={handleSignup}>Signup</button>
//     </>
//   );
// };

// export default HomeScreen;
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import "./HomeScreen.css"; // ✅ Import the CSS file

const HomeScreen = () => {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };
  const handleSignup = () => {
    navigate("/signup");
  };

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/hello")
      .then((res) => setMessage(res.data.message))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="home-container">
      <div className="home-card">
        <h1 className="home-title">Welcome to Home Screen</h1>
        <p className="home-message">{message}</p>

        <div className="button-group">
          <button className="btn login-btn" onClick={handleLogin}>
            Login
          </button>
          <button className="btn signup-btn" onClick={handleSignup}>
            Signup
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
