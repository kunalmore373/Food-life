import React from 'react';
import '../../assets/auth.css';
import { Link } from 'react-router-dom';


export default function PartnerLogin() {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-title">Food Partner Login</div>
        <div className="auth-subtitle">Manage your listings and orders</div>
        <form className="auth-form">
          <input className="auth-input" type="email" placeholder="Email" required />
          <input className="auth-input" type="password" placeholder="Password" required />
          <button className="auth-btn" type="submit">Login</button>
        </form>
        <Link className="auth-link" to="/food-partner/register">Don't have an account? Register</Link>
      </div>
    </div>
  );
}
