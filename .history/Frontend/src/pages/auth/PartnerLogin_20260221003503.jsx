import React from 'react';
import '../../assets/auth.css';
import { Link } from 'react-router-dom';
import axios from 'axios'; // Importing axios for making API calls
import { useNavigate } from 'react-router-dom'; // Importing useNavigate for programmatic navigation after registration

export default function PartnerLogin() {
  const navigate = useNavigate(); // Initialize useNavigate hook

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    try {
      const response = await axios.post("http://localhost:3000/api/auth/food-partner/login", {
        email: email,
        password: password
      }, {
        withCredentials: true // Include credentials for cookie handling if needed
      });
      alert("Login successful!");
      console.log(response.data);
      navigate("/create-food"); // Navigate to partner dashboard after successful login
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
        <form className="auth-form">
          <input className="auth-input" type="email" name="email" placeholder="Email" required />
          <input className="auth-input" type="password" name="password" placeholder="Password" required />
          <button className="auth-btn" type="submit" onClick={handleSubmit}>Login</button>
        </form>
        <Link className="auth-link" to="/food-partner/register">Don't have an account? Register</Link>
      </div>
    </div>
  );
}
