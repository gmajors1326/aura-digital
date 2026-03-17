import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Sparkles } from 'lucide-react';

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = isSignUp ? await signUp({ email, password }) : await signIn({ email, password });
    if (error) alert(error.message);
  };

  return (
    <div className="min-h-screen bg-aura-sand flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm p-8 border border-stone-200">
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl text-aura-slate mb-2">Aura</h1>
          <p className="text-stone-500 text-sm tracking-widest uppercase">The Minimalist Planner</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-semibold text-aura-slate uppercase mb-1">Email</label>
            <input 
              type="email" 
              className="w-full p-3 bg-aura-offwhite border border-stone-200 rounded-lg focus:ring-1 focus:ring-aura-indigo outline-none transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-aura-slate uppercase mb-1">Password</label>
            <input 
              type="password" 
              className="w-full p-3 bg-aura-offwhite border border-stone-200 rounded-lg focus:ring-1 focus:ring-aura-indigo outline-none transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button className="w-full py-3 bg-aura-slate text-white rounded-lg font-medium hover:bg-opacity-90 transition-all flex items-center justify-center gap-2">
            {isSignUp ? 'Create Account' : 'Enter Sanctuary'}
            <Sparkles size={16} />
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-stone-500 text-sm hover:text-aura-indigo transition-colors"
          >
            {isSignUp ? 'Already have an account? Login' : 'New to Aura? Sign up'}
          </button>
        </div>
      </div>
    </div>
  );
}
