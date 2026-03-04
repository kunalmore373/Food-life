import React from 'react';
import '../assets/auth.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function UserRegister() {

  const handleSubmit = async (e) => {
    e.preventDefault() ;

    const FullName = e.target.fullName.value ;
    const email = e.target.email.value ;
    const password = e.target.password.value ;
    
    await axios.post('http://localhost:3000/api/auth/user/register'" , {
      fullName : FullName ,
      email : email ,
      password : password
    }).then((res) => {
      alert(res.data.message) ;
    }).catch((err) => {
      alert(err.response.data.message) ;
    }) ;

  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-title">User Register</div>
        <div className="auth-subtitle">Join our community and enjoy fresh meals</div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input className="auth-input" type="text" placeholder="Full Name" name="fullName"required />
          <input className="auth-input" type="email" placeholder="Email" name='email' required />
          <input className="auth-input" type="password" placeholder="Password" name='password' required />
          <button className="auth-btn" type="submit">Register</button>
        </form>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', alignItems: 'center' }}>
          <Link className="auth-link" to="/user/login">Already have an account? Login</Link>
          <Link className="auth-link" to="/food-partner/register">Register as food-partner</Link>
        </div>
      </div>
    </div>
  );
}

