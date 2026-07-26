import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';
import FaultyTerminal from '../components/backgrounds/FaultyTerminal';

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
      await API.post('/auth/signup', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong during signup');
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <FaultyTerminal
          scale={2}
          gridMul={[2, 1]}
          digitSize={1.5}
          timeScale={0.3}
          scanlineIntensity={0.3}
          glitchAmount={1}
          flickerAmount={1}
          noiseAmp={0}
          chromaticAberration={0}
          dither={0}
          curvature={0.2}
          tint="#22c55e"
          mouseReact={true}
          mouseStrength={0.2}
          pageLoadAnimation={true}
          brightness={0.8}
        />
      </div>

      <div className="relative z-10 w-full max-w-md rounded-2xl bg-black/70 backdrop-blur-xl p-8 shadow-2xl border border-white/10">
        <h2 className="text-2xl font-bold text-white text-center mb-6">Create your account</h2>
        
        {error && <div className="mb-4 text-sm text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-lg">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Full Name</label>
            <input type="text" name="name" required onChange={handleChange} className="w-full rounded-lg border border-white/10 bg-white/5 p-2.5 text-white outline-none focus:border-green-500 transition-colors" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
            <input type="email" name="email" required onChange={handleChange} className="w-full rounded-lg border border-white/10 bg-white/5 p-2.5 text-white outline-none focus:border-green-500 transition-colors" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Password</label>
            <input type="password" name="password" required onChange={handleChange} className="w-full rounded-lg border border-white/10 bg-white/5 p-2.5 text-white outline-none focus:border-green-500 transition-colors" placeholder="••••••••" />
          </div>
          <button type="submit" className="w-full rounded-lg bg-green-600 p-2.5 text-sm font-semibold text-white shadow-sm hover:bg-green-500 transition-colors">Sign up</button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-400">Already have an account? <Link to="/login" className="font-semibold text-green-400 hover:underline">Log in</Link></p>
      </div>
    </div>
  );
}

export default Signup;
