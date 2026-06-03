import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import toast from 'react-hot-toast';
import { Zap, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
    if (!form.password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const user = await login({ email: form.email, password: form.password });
      toast.success(`Welcome back, ${user.name?.split(' ')[0] || 'there'}!`);
      navigate('/dashboard');
    } catch (err) {
      const msg = err.message || 'Login failed';
      if (msg.toLowerCase().includes('invalid') || msg.toLowerCase().includes('credentials')) {
        setErrors({ email: 'Invalid email or password' });
      } else if (msg.toLowerCase().includes('network') || msg.toLowerCase().includes('fetch')) {
        toast.error('Cannot connect to server. Please verify your backend is running.');
      } else {
        toast.error(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0B1426]">
      {/* Left panel - Deep Navy */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-[#0B1426] p-16 relative overflow-hidden border-r border-white/10">
        {/* Ambient glow */}
        <div className="absolute top-0 left-0 w-[60%] h-[50%] bg-brand-600/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center shadow-lg">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-white text-lg tracking-tight">Insightify</span>
          </div>
        </div>

        <div className="relative z-10 my-auto max-w-md">
          <h2 className="text-3xl font-display font-bold text-white mb-4 leading-tight">
            Enterprise-grade<br /><span className="italic font-light text-slate-400">strategic validation</span>
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed mb-8">
            Access your dashboard to construct complete business model reports, task breakdowns, and financial estimates.
          </p>
          
          <div className="space-y-4">
            {[
              'Business plan reports in under 10 seconds',
              'Visual 3-year revenue estimations',
              'Contextual AI Chat Advisor integration'
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <div className="w-5 h-5 rounded bg-white/10 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Sparkles size={11} className="text-brand-400" />
                </div>
                <span className="font-medium text-slate-400">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-600 font-medium">
          © 2026 Insightify · Strategic Modeling Platform
        </div>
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

          <h1 className="text-2xl font-display font-bold text-textPrimary mb-1.5">Sign in to your account</h1>
          <p className="text-sm text-textSecondary mb-8">
            Don&apos;t have an account yet?{' '}
            <Link to="/register" className="text-brand-500 hover:underline font-semibold transition-colors">
              Create an account
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider block mb-2">
                Email address
              </label>
              <input
                type="email"
                placeholder="name@company.com"
                value={form.email}
                onChange={(e) => { setForm((f) => ({ ...f, email: e.target.value })); setErrors((ev) => ({ ...ev, email: '' })); }}
                className={`input-field ${errors.email ? 'border-red-400 ring-2 ring-red-400/10' : ''}`}
              />
              {errors.email && <p className="text-error text-xs mt-1.5 font-medium">{errors.email}</p>}
            </div>

            <div>
              <label className="text-xs font-semibold text-textSecondary uppercase tracking-wider block mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => { setForm((f) => ({ ...f, password: e.target.value })); setErrors((ev) => ({ ...ev, password: '' })); }}
                  className={`input-field pr-11 ${errors.password ? 'border-red-400 ring-2 ring-red-400/10' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-textSecondary hover:text-textPrimary"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-error text-xs mt-1.5 font-medium">{errors.password}</p>}
            </div>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={!loading ? { scale: 1.01 } : {}}
              whileTap={!loading ? { scale: 0.99 } : {}}
              className="w-full btn-primary justify-center py-2.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Authenticating...
                </span>
              ) : (
                <span className="flex items-center gap-1.5">Sign In <ArrowRight size={15} /></span>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
