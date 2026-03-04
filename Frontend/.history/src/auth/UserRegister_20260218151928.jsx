import React from 'react';
import '../assets/auth.css';
import { Link } from 'react-router-dom';

export default function UserRegister() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-title">User Register</div>
        <form className="auth-form">
          <input className="auth-input" type="text" placeholder="Full Name" required />
          <input className="auth-input" type="email" placeholder="Email" required />
          <input className="auth-input" type="password" placeholder="Password" required />
          <button className="auth-btn" type="submit">Register</button>
        </form>
        <Link className="auth-link" to="/login">Already have an account? Login</Link>
      </div>
    </div>
  );
}
