import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';
import toast from 'react-hot-toast';
import useAuth from '../../hooks/useAuth';

const Login = () => {
  const { loginUser, loginWithGoogle } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;
    setSubmitting(true);
    try {
      await loginUser(email, password);
      toast.success('Logged in successfully!');
      navigate(from, { replace: true });
    } catch (err) {
      const code = err?.code;
      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        toast.error('Invalid email or password.');
      } else if (err?.message?.includes('Network Error')) {
        toast.error('Could not reach the server. Is your backend (npm run dev) running?');
      } else {
        toast.error(code || 'Login failed. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      toast.success('Logged in with Google');
      navigate(from, { replace: true });
    } catch {
      toast.error('Google login failed');
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-sand-50 px-4 py-12 dark:bg-ink">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft dark:bg-forest-900/40">
        <h1 className="font-display text-3xl font-semibold text-forest-900 dark:text-sand-50">Welcome back</h1>
        <p className="mt-2 text-sm text-forest-500 dark:text-sand-400">Log in to your Nestify account.</p>

        <form onSubmit={handleLogin} className="mt-8 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Email</label>
            <input type="email" name="email" required className="input-field" placeholder="you@example.com" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Password</label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                name="password"
                required
                className="input-field pr-10"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-forest-400"
              >
                {showPass ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-forest-100 dark:bg-forest-800" />
          <span className="text-xs uppercase text-forest-400">or</span>
          <div className="h-px flex-1 bg-forest-100 dark:bg-forest-800" />
        </div>

        <button onClick={handleGoogleLogin} className="btn-secondary w-full">
          <FaGoogle /> Continue with Google
        </button>

        <p className="mt-6 text-center text-sm text-forest-600 dark:text-sand-300">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-forest-800 underline dark:text-sand-100">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
