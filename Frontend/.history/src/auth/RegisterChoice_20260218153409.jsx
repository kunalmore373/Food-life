import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/auth.css';

export default function RegisterChoice() {
  return (
    <div className="auth-container">
      <div className="auth-box" style={{ textAlign: 'center' }}>
        <div className="auth-title">Create an account</div>
        <p style={{ color: 'var(--color-text)', margin: 0, opacity: 0.9 }}>Choose how you'd like to register</p>

        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem', justifyContent: 'center' }}>
          <Link to="/user/register" className="auth-btn" style={{ padding: '0.75rem 1.25rem' }}>
            Register as normal user
          </Link>

          <Link to="/food-partner/register" className="auth-btn" style={{ padding: '0.75rem 1.25rem', background: 'transparent', color: 'var(--color-primary)', border: '1px solid var(--color-border)' }}>
            Register as food-partner
          </Link>
        </div>
      </div>
    </div>
  );
}
