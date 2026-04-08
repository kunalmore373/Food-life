import React from 'react';
import '../../assets/auth.css';
import { Link } from 'react-router-dom';
import axiosInstance from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function PartnerLogin() {
  const navigate = useNavigate();
  const { setFoodPartner } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    try {
      const response = await axiosInstance.post("/auth/foodpartner/login", {
        email: email,
        password: password
      });
      alert("Login successful!");
      setFoodPartner(response.data.foodPartner);
      navigate("/create-food");
    } catch (error) {
      console.error(error);
      alert("Login failed: " + (error.response?.data?.message || error.message));
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-title">Food Partner Login</div>
        <div className="auth-subtitle">Manage your listings and orders</div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input className="auth-input" type="email" name="email" placeholder="Email" required />
          <input className="auth-input" type="password" name="password" placeholder="Password" required />
          <button className="auth-btn" type="submit">Login</button>
        </form>
        <Link className="auth-link" to="/food-partner/register">Don't have an account? Register</Link>
      </div>
    </div>
  );
}
