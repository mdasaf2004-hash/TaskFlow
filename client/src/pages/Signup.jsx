import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Signup() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      // Make API call to our local backend server
      await axios.post('http://localhost:5000/api/auth/signup', formData);
      navigate('/login'); // Redirect to login page on success
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong during signup');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Create your account</h2>
        
        {error && <div className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded-lg">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Full Name</label>
            <input type="text" name="name" required onChange={handleChange} className="w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-indigo-500" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Email Address</label>
            <input type="email" name="email" required onChange={handleChange} className="w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-indigo-500" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Password</label>
            <input type="password" name="password" required onChange={handleChange} className="w-full rounded-lg border border-slate-200 p-2.5 outline-none focus:border-indigo-500" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full rounded-lg bg-indigo-600 p-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors">Sign up</button>
        </form>
        <p className="mt-4 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-semibold text-indigo-600 hover:underline">Log in</Link></p>
      </div>
    </div>
  );
}

export default Signup;