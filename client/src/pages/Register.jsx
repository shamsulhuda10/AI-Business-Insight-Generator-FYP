import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';
import { Zap, Eye, EyeOff, ArrowRight, User, Mail, Lock, Sparkles, FileText, BarChart3, MessageSquare } from 'lucide-react';

export default function Register() {
  const { register } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email format';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const user = await register({ name: form.name.trim(), email: form.email, password: form.password });
      toast.success(`Account created! Welcome, ${user.name?.split(' ')[0] || form.name.split(' ')[0]}!`);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.message || 'Registration failed';
      if (msg.toLowerCase().includes('exists') || msg.toLowerCase().includes('already')) {
        setErrors({ email: 'An account with this email already exists' });
      } else if (msg.toLowerCase().includes('network') || msg.toLowerCase().includes('fetch')) {
        toast.error('Cannot connect to server. Please verify your backend is running.');
      } else {
        toast.error(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  const field = (key) => ({
    value: form[key],
    onChange: e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(er => ({ ...er, [key]: '' })); },
    className: `input-field ${errors[key] ? 'border-red-400 ring-2 ring-red-400/10' : ''}`,
  });

  const strengthPct = Math.min(100, (form.password.length / 12) * 100);
  const strengthColor = strengthPct < 40 ? 'bg-red-500' : strengthPct < 70 ? 'bg-amber-500' : 'bg-emerald-500';
  const strengthLabel = strengthPct < 40 ? 'Weak' : strengthPct < 70 ? 'Good' : 'Strong';

  return (
    <div className="min-h-screen flex bg-[#0B1426]">
      {/* Left panel - Deep Navy */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-[#0B1426] p-16 relative overflow-hidden border-r border-white/10">
        {/* Ambient glow */}
        <div className="absolute bottom-0 right-0 w-[60%] h-[50%] bg-brand-600/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center shadow-lg">
            <Zap size={16} className="text-white" />
          </div>
          <span className="font-display font-bold text-white text-lg tracking-tight">Insightify</span>
        </div>
        
        <div className="relative z-10 my-auto max-w-md">
          <h2 className="text-3xl font-display font-bold text-white mb-4 leading-tight">
            Join founders<br /><span className="italic font-light text-slate-400">mapping strategy</span>
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed mb-8">
            Create a free account to build comprehensive strategy decks and financial models.
          </p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: FileText, label: 'Unlimited Plans' },
              { icon: Zap, label: 'Instant Gen' },
              { icon: Sparkles, label: 'AI Advisor' },
              { icon: BarChart3, label: 'Analytics' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="bg-white/5 border border-white/10 rounded-lg p-3 flex items-center gap-2.5">
                  <Icon size={15} className="text-brand-400" />
                  <span className="text-xs text-slate-300 font-semibold">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="relative z-10 text-xs text-slate-600 font-medium">© 2026 Insightify</div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-2.5 mb-10 justify-center">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-display font-semibold text-textPrimary text-lg">Insightify</span>
          </div>

          <h1 className="text-2xl font-display font-bold text-textPrimary mb-1.5">Create your account</h1>
          <p className="text-sm text-textSecondary mb-8">
            Already have one?{' '}
            <Link to="/login" className="text-brand-500 hover:underline font-semibold transition-colors">
              Sign in
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider block mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
                <input type="text" placeholder="Alex Carter" {...field('name')} className={`input-field pl-9 ${errors.name ? 'border-red-400 ring-2 ring-red-400/10' : ''}`} />
              </div>
              {errors.name && <p className="text-error text-xs mt-1.5 font-medium">{errors.name}</p>}
            </div>

            <div>
              <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider block mb-1.5">
                Email address
              </label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
                <input type="email" placeholder="name@company.com" {...field('email')} className={`input-field pl-9 ${errors.email ? 'border-red-400 ring-2 ring-red-400/10' : ''}`} />
              </div>
              {errors.email && <p className="text-error text-xs mt-1.5 font-medium">{errors.email}</p>}
            </div>

            <div>
              <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider block mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Min. 6 characters"
                  {...field('password')}
                  className={`input-field pl-9 pr-11 ${errors.password ? 'border-red-400 ring-2 ring-red-400/10' : ''}`}
                />
                <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-textSecondary hover:text-textPrimary">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {form.password && (
                <div className="mt-2">
                  <div className="h-1 rounded-full bg-slate-100 overflow-hidden">
                    <motion.div animate={{ width: `${strengthPct}%` }} className={`h-full rounded-full ${strengthColor} transition-all duration-300`} />
                  </div>
                  <p className="text-[10px] text-textSecondary mt-1 font-medium">{strengthLabel} password strength</p>
                </div>
              )}
              {errors.password && <p className="text-error text-xs mt-1.5 font-medium">{errors.password}</p>}
            </div>

            <div>
              <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider block mb-1.5">
                Confirm Password
              </label>
              <input type="password" placeholder="Repeat password" {...field('confirm')} className={`input-field ${errors.confirm ? 'border-red-400 ring-2 ring-red-400/10' : ''}`} />
              {errors.confirm && <p className="text-error text-xs mt-1.5 font-medium">{errors.confirm}</p>}
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={!loading ? { scale: 1.01 } : {}}
              whileTap={!loading ? { scale: 0.99 } : {}}
              className="w-full btn-primary justify-center py-2.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                  </svg>
                  Creating account...
                </span>
              ) : (
                <span className="flex items-center gap-1.5">Create Account <ArrowRight size={15} /></span>
              )}
            </motion.button>
          </form>

          <p className="text-center text-xs text-textSecondary mt-6">
            By signing up, you agree to our{' '}
            <span className="text-textPrimary hover:underline cursor-pointer font-medium">Terms</span> &{' '}
            <span className="text-textPrimary hover:underline cursor-pointer font-medium">Privacy Policy</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
