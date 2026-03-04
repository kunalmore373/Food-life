import React from 'react';
import '../assets/auth.css';
import { Link } from 'react-router-dom';

export default function PartnerRegister() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-title">Food Partner Register</div>
        <form className="auth-form">
          <input className="auth-input" type="text" placeholder="Business Name" required />
          <input className="auth-input" type="email" placeholder="Email" required />
          <input className="auth-input" type="password" placeholder="Password" required />
          <input className="auth-input" type="text" placeholder="Contact Number" required />
          <button className="auth-btn" type="submit">Register</button>
        </form>
        <Link className="auth-link" to="/partner/login">Already have an account? Login</Link>
      </div>
    </div>
  );
}
