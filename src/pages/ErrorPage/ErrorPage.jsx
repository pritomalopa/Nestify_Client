import { Link, useNavigate } from 'react-router-dom';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-sand-50 px-4 text-center dark:bg-ink">
      <svg width="90" height="90" viewBox="0 0 64 64" className="mb-6">
        <rect width="64" height="64" rx="14" fill="#1d4f44" />
        <path d="M32 14 14 28v22h12V36h12v14h12V28L32 14Z" fill="#f3e1bd" />
      </svg>
      <h1 className="font-display text-6xl font-bold text-forest-800 dark:text-sand-100">404</h1>
      <p className="mt-3 max-w-md text-forest-600 dark:text-sand-300">
        We couldn't find the page you were looking for. It may have been moved, or the address might be incorrect.
      </p>
      <div className="mt-8 flex gap-4">
        <button onClick={() => navigate(-1)} className="btn-secondary">Go Back</button>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    </div>
  );
};

export default ErrorPage;
