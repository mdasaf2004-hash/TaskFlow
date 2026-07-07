import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      
      // Save the JWT token and basic user info to local storage
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      navigate('/dashboard'); // Route straight into our board management view
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Welcome back</h2>
        
        {error && <div className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded-lg">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Email Address</label>
            <input type="email" name="email" required onChange={handleChange} className="w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-indigo-500" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Password</label>
            <input type="password" name="password" required onChange={handleChange} className="w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-indigo-500" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full rounded-lg bg-indigo-600 p-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors">Log in</button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-500">New to TaskFlow? <Link to="/signup" className="font-semibold text-indigo-600 hover:underline">Create an account</Link></p>
      </div>
    </div>
  );
}

export default Login;