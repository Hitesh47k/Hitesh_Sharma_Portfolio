import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, ShieldCheck, Mail, Lock, Phone, ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';

export default function AuthModal() {
  const { isAuthModalOpen, authModalView, setAuthModalOpen, setAuthModalView, checkAuth } = useAuthStore();
  const navigate = useNavigate();
  
  if (!isAuthModalOpen) return null;

  const handleClose = () => {
    setAuthModalOpen(false);
  };

  return (
    <AnimatePresence>
      {isAuthModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', bounce: 0.3, duration: 0.6 }}
            className="w-full max-w-md bg-bg-main text-text-main border border-glass-border shadow-2xl rounded-3xl overflow-hidden relative"
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-colors z-20"
            >
              <X className="w-5 h-5 text-text-main" />
            </button>

            <div className="p-6 sm:p-8">
              {authModalView === 'role-selection' && <RoleSelection />}
              {authModalView === 'user-login' && <UserLogin onClose={handleClose} />}
              {authModalView === 'admin-login' && <AdminLogin onClose={handleClose} />}
              {authModalView === 'register' && <UserRegister />}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function RoleSelection() {
  const setAuthModalView = useAuthStore((state) => state.setAuthModalView);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex flex-col space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold display-font">Welcome Back</h2>
        <p className="text-text-main/60 text-sm">Please select your login type to continue</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <button
          onClick={() => setAuthModalView('user-login')}
          className="flex items-center gap-4 p-5 rounded-2xl border-2 border-glass-border hover:border-primary bg-black/5 dark:bg-white/5 hover:bg-primary/5 transition-all group text-left card-hover"
        >
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:scale-110 transition-transform">
            <User className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg display-font">User Login</h3>
            <p className="text-xs text-text-main/60">Access your dashboard and saved projects</p>
          </div>
        </button>

        <button
          onClick={() => setAuthModalView('admin-login')}
          className="flex items-center gap-4 p-5 rounded-2xl border-2 border-glass-border hover:border-secondary bg-black/5 dark:bg-white/5 hover:bg-secondary/5 transition-all group text-left card-hover"
        >
          <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0 group-hover:scale-110 transition-transform">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg display-font">Admin Login</h3>
            <p className="text-xs text-text-main/60">Manage portfolio content and settings</p>
          </div>
        </button>
      </div>
    </motion.div>
  );
}

function UserLogin({ onClose }: { onClose: () => void }) {
  const setAuthModalView = useAuthStore((state) => state.setAuthModalView);
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data: any) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, role: 'user' })
      });
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.error || 'Login failed');
      
      toast.success('Logged in successfully!');
      await checkAuth();
      onClose();
      navigate('/dashboard');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col space-y-6"
    >
      <div className="flex items-center gap-3 mb-2">
        <button onClick={() => setAuthModalView('role-selection')} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors -ml-2">
          <ArrowLeft className="w-5 h-5 text-text-main/70" />
        </button>
        <h2 className="text-2xl font-bold display-font">User Login</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-text-main/70 ml-1">Email or Username</label>
          <div className="relative">
            <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-text-main/40" />
            <input
              {...register('usernameOrEmail', { required: 'This field is required' })}
              className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-all form-input-animate ${errors.usernameOrEmail ? 'border-red-500' : 'border-glass-border focus:border-primary'}`}
              placeholder="Enter your email or username"
            />
          </div>
          {errors.usernameOrEmail && <span className="text-red-500 text-xs ml-1">{errors.usernameOrEmail.message as string}</span>}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-text-main/70 ml-1">Password</label>
          <div className="relative">
            <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-text-main/40" />
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('password', { required: 'Password is required' })}
              className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl pl-10 pr-10 py-3 text-sm focus:outline-none transition-all form-input-animate ${errors.password ? 'border-red-500' : 'border-glass-border focus:border-primary'}`}
              placeholder="Enter your password"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-main/40 hover:text-text-main/70">
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && <span className="text-red-500 text-xs ml-1">{errors.password.message as string}</span>}
        </div>

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded border-glass-border text-primary focus:ring-primary bg-black/5 dark:bg-white/5" />
            <span className="text-text-main/70">Remember Me</span>
          </label>
          <a href="#" className="text-primary hover:underline font-medium">Forgot Password?</a>
        </div>

        <button
          disabled={isSubmitting}
          type="submit"
          className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 mt-4 btn-animate"
        >
          {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Login'}
        </button>
      </form>

      <div className="text-center text-sm text-text-main/70">
        Don't have an account?{' '}
        <button onClick={() => setAuthModalView('register')} className="text-primary font-bold hover:underline">
          Register Now
        </button>
      </div>
    </motion.div>
  );
}

function AdminLogin({ onClose }: { onClose: () => void }) {
  const setAuthModalView = useAuthStore((state) => state.setAuthModalView);
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data: any) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, role: 'admin' })
      });
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.error || 'Login failed');
      
      toast.success('Admin logged in successfully!');
      await checkAuth();
      onClose();
      navigate('/admin');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col space-y-6"
    >
      <div className="flex items-center gap-3 mb-2">
        <button onClick={() => setAuthModalView('role-selection')} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors -ml-2">
          <ArrowLeft className="w-5 h-5 text-text-main/70" />
        </button>
        <h2 className="text-2xl font-bold display-font">Admin Login</h2>
      </div>

      <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-3 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
        <p className="text-xs text-secondary/90 leading-relaxed">
          Authorized personnel only. Please sign in with your administrator credentials.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-text-main/70 ml-1">Admin ID / Username</label>
          <div className="relative">
            <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-text-main/40" />
            <input
              {...register('usernameOrEmail', { required: 'Admin ID is required' })}
              className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none transition-all form-input-animate ${errors.usernameOrEmail ? 'border-red-500' : 'border-glass-border focus:border-secondary'}`}
              placeholder="Enter Admin ID"
            />
          </div>
          {errors.usernameOrEmail && <span className="text-red-500 text-xs ml-1">{errors.usernameOrEmail.message as string}</span>}
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-text-main/70 ml-1">Password</label>
          <div className="relative">
            <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-text-main/40" />
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('password', { required: 'Password is required' })}
              className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl pl-10 pr-10 py-3 text-sm focus:outline-none transition-all form-input-animate ${errors.password ? 'border-red-500' : 'border-glass-border focus:border-secondary'}`}
              placeholder="Enter password"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-main/40 hover:text-text-main/70">
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && <span className="text-red-500 text-xs ml-1">{errors.password.message as string}</span>}
        </div>

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="rounded border-glass-border text-secondary focus:ring-secondary bg-black/5 dark:bg-white/5" />
            <span className="text-text-main/70">Remember Me</span>
          </label>
        </div>

        <button
          disabled={isSubmitting}
          type="submit"
          className="w-full bg-gradient-to-r from-secondary to-purple-600 hover:opacity-90 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 mt-4 btn-animate"
        >
          {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Secure Login'}
        </button>
      </form>
    </motion.div>
  );
}

function UserRegister() {
  const setAuthModalView = useAuthStore((state) => state.setAuthModalView);
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  
  const password = watch('password');

  const onSubmit = async (data: any) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.error || 'Registration failed');
      
      toast.success('Registration successful! Please login.');
      setAuthModalView('user-login');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col space-y-5"
    >
      <div className="flex items-center gap-3 mb-1">
        <button onClick={() => setAuthModalView('user-login')} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full transition-colors -ml-2">
          <ArrowLeft className="w-5 h-5 text-text-main/70" />
        </button>
        <h2 className="text-2xl font-bold display-font">Create Account</h2>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <input
              {...register('name', { required: 'Name is required' })}
              className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-all form-input-animate ${errors.name ? 'border-red-500' : 'border-glass-border focus:border-primary'}`}
              placeholder="Full Name"
            />
            {errors.name && <span className="text-red-500 text-[10px] ml-1">{errors.name.message as string}</span>}
          </div>
          <div className="space-y-1">
            <input
              {...register('username', { required: 'Username required' })}
              className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl px-4 py-2.5 text-sm focus:outline-none transition-all form-input-animate ${errors.username ? 'border-red-500' : 'border-glass-border focus:border-primary'}`}
              placeholder="Username"
            />
            {errors.username && <span className="text-red-500 text-[10px] ml-1">{errors.username.message as string}</span>}
          </div>
        </div>

        <div className="space-y-1">
          <div className="relative">
            <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-main/40" />
            <input
              type="email"
              {...register('email', { 
                required: 'Email is required',
                pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "invalid email address" }
              })}
              className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none transition-all form-input-animate ${errors.email ? 'border-red-500' : 'border-glass-border focus:border-primary'}`}
              placeholder="Email Address"
            />
          </div>
          {errors.email && <span className="text-red-500 text-[10px] ml-1">{errors.email.message as string}</span>}
        </div>

        <div className="space-y-1">
          <div className="relative">
            <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-main/40" />
            <input
              type="tel"
              {...register('mobile')}
              className="w-full bg-black/5 dark:bg-white/5 border border-glass-border focus:border-primary rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none transition-all form-input-animate"
              placeholder="Mobile Number (Optional)"
            />
          </div>
        </div>

        <div className="space-y-1">
          <div className="relative">
            <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-main/40" />
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('password', { 
                required: 'Password is required',
                minLength: { value: 8, message: 'Minimum 8 characters' }
              })}
              className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl pl-9 pr-9 py-2.5 text-sm focus:outline-none transition-all form-input-animate ${errors.password ? 'border-red-500' : 'border-glass-border focus:border-primary'}`}
              placeholder="Password"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-main/40 hover:text-text-main/70">
              {showPassword ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
            </button>
          </div>
          {errors.password && <span className="text-red-500 text-[10px] ml-1">{errors.password.message as string}</span>}
        </div>

        <div className="space-y-1">
          <div className="relative">
            <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-main/40" />
            <input
              type={showPassword ? 'text' : 'password'}
              {...register('confirmPassword', { 
                required: 'Please confirm password',
                validate: value => value === password || 'Passwords do not match'
              })}
              className={`w-full bg-black/5 dark:bg-white/5 border rounded-xl pl-9 pr-9 py-2.5 text-sm focus:outline-none transition-all form-input-animate ${errors.confirmPassword ? 'border-red-500' : 'border-glass-border focus:border-primary'}`}
              placeholder="Confirm Password"
            />
          </div>
          {errors.confirmPassword && <span className="text-red-500 text-[10px] ml-1">{errors.confirmPassword.message as string}</span>}
        </div>

        <div className="flex items-start gap-2 text-[11px] mt-2">
          <input type="checkbox" {...register('terms', { required: 'You must accept terms' })} className="mt-0.5 rounded border-glass-border text-primary focus:ring-primary bg-black/5 dark:bg-white/5" />
          <span className="text-text-main/70 leading-tight">I accept the Terms & Conditions and Privacy Policy</span>
        </div>
        {errors.terms && <span className="text-red-500 text-[10px] ml-1 block -mt-1">{errors.terms.message as string}</span>}

        <button
          disabled={isSubmitting}
          type="submit"
          className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-50 mt-2 btn-animate"
        >
          {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Register'}
        </button>
      </form>

      <div className="text-center text-[13px] text-text-main/70">
        Already have an account?{' '}
        <button onClick={() => setAuthModalView('user-login')} className="text-primary font-bold hover:underline">
          Login
        </button>
      </div>
    </motion.div>
  );
}
