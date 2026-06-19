import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaGoogle, FaEye, FaEyeSlash } from 'react-icons/fa';
import toast from 'react-hot-toast';
import useAuth from '../../hooks/useAuth';
import { uploadImageToImgBB } from '../../utils/imageUpload';

// Reliable default avatar that doesn't depend on Unsplash
const DEFAULT_AVATAR = 'https://i.pravatar.cc/300?img=3';

const Register = () => {
  const { registerUser, loginWithGoogle } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (password) => {
    if (password.length < 6) return 'Password must be at least 6 characters long';
    if (!/[A-Z]/.test(password)) return 'Password must contain at least one uppercase letter';
    if (!/[a-z]/.test(password)) return 'Password must contain at least one lowercase letter';
    return null;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const imageFile = form.image.files[0];

    const passwordError = validatePassword(password);
    if (passwordError) return toast.error(passwordError);

    setSubmitting(true);
    try {
      let photoURL = DEFAULT_AVATAR;
      if (imageFile) {
        photoURL = await uploadImageToImgBB(imageFile);
      }
      await registerUser(name, email, password, photoURL);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (err) {
      // Show the real reason so it's actually debuggable instead of a generic message.
      const code = err?.code; // e.g. 'auth/email-already-in-use', 'auth/operation-not-allowed'
      if (code === 'auth/email-already-in-use') {
        toast.error('This email is already registered. Try logging in instead, or use a different email.');
      } else if (code === 'auth/operation-not-allowed') {
        toast.error('Email/Password sign-in is not enabled in Firebase. Enable it in Firebase Console → Authentication.');
      } else if (code) {
        toast.error(`Registration failed: ${code}`);
      } else if (err?.message?.includes('Network Error')) {
        toast.error('Could not reach the server. Is your backend (npm run dev) running on the expected port?');
      } else {
        toast.error(err?.response?.data?.message || err?.message || 'Registration failed.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      toast.success('Signed in with Google');
      navigate('/dashboard');
    } catch {
      toast.error('Google sign-up failed');
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-sand-50 px-4 py-12 dark:bg-ink">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft dark:bg-forest-900/40">
        <h1 className="font-display text-3xl font-semibold text-forest-900 dark:text-sand-50">Create your account</h1>
        <p className="mt-2 text-sm text-forest-500 dark:text-sand-400">Join Nestify to find or list your next rental.</p>

        <form onSubmit={handleRegister} className="mt-8 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Full Name</label>
            <input type="text" name="name" required className="input-field" placeholder="Jane Doe" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">Email</label>
            <input type="email" name="email" required className="input-field" placeholder="you@example.com" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-forest-700 dark:text-sand-200">
              Profile Photo <span className="text-forest-400">(optional)</span>
            </label>
            <input type="file" name="image" accept="image/*" className="input-field" />
            <p className="mt-1 text-xs text-forest-400">Uploaded via ImgBB. If skipped, a default avatar is used.</p>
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
            <p className="mt-1 text-xs text-forest-400">Min 6 characters, one uppercase & one lowercase letter.</p>
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? 'Creating account...' : 'Register'}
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
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-forest-800 underline dark:text-sand-100">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
