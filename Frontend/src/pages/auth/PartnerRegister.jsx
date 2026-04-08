import React from 'react';
import '../../assets/auth.css';
import { Link } from 'react-router-dom';
import axiosInstance from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function PartnerRegister() {

  const navigate = useNavigate();
  const { setFoodPartner } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const businessName = e.target.businessName.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const address = e.target.address.value;
    try {
      const response = await axiosInstance.post("/auth/foodpartner/register", {
        name,
        businessName,
        phone,
        email,
        password,
        address
      });
      alert("Partner registered successfully!");
      setFoodPartner(response.data.foodPartner);
      navigate("/create-food");
    } catch (error) {
      console.error(error);
      alert("Registration failed: " + (error.response?.data?.message || error.message));
    }
  } 

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-title">Partner sign up</div>
        <div className="auth-subtitle">Grow your business with our platforms</div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input className="auth-input" type="text" name="name" placeholder="Full Name" required />
          <input className="auth-input" type="text" name="businessName" placeholder="Business Name" required />
          <input className="auth-input" type="tel" name="phone" placeholder="Phone Number" required />
          <input className="auth-input" type="email" name="email" placeholder="Email" required />
          <input className="auth-input" type="password" name="password" placeholder="Password" required />
          <textarea className="auth-input" name="address" placeholder="Address" rows="3" required />
          <button className="auth-btn" type="submit">Register</button>
        </form>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', alignItems: 'center' }}>
          <Link className="auth-link" to="/food-partner/login">Already have an account? Login</Link>
          <Link className="auth-link" to="/user/register">Register as normal user</Link>
        </div>
      </div>
    </div>
  );
}
