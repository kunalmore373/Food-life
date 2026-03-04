import React from 'react';
import '../../assets/auth.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Importing useNavigate for programmatic navigation after registration

export default function UserRegister() {
  const navigate = useNavigate();// Initialize useNavigate hook

  const handleSubmit = async (e) => {
    e.preventDefault() ;
    // Extract form values
    const FullName = e.target.fullName.value ;
    const email = e.target.email.value ;
    const password = e.target.password.value ;
    
    try {
      // Make API call to register the user to the backend
      const response = await axios.post("http://localhost:3000/api/auth/user/register" , {
        username : FullName ,
        email : email ,
        password : password
      },{
        withCredentials : true // Include credentials for cookie handling if needed
      } ) ;
      alert("User registered successfully!");
      console.log(response.data);
      //use to navigate to create-food page after successful registration
      navigate("/create-food") ;

    } catch (error) {
      console.error(error);
      alert("Registration failed: " + (error.response?.data?.message || error.message));
    }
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

