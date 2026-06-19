import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="border-t border-forest-100 bg-forest-950 text-sand-100 dark:border-forest-800">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-8 md:grid-cols-4 lg:px-16">
        <div className="space-y-3 md:col-span-2">
          <Link to="/" className="flex items-center gap-2">
            <svg width="30" height="30" viewBox="0 0 64 64">
              <rect width="64" height="64" rx="14" fill="#dbab5e" />
              <path d="M32 14 14 28v22h12V36h12v14h12V28L32 14Z" fill="#0f2b26" />
            </svg>
            <span className="font-display text-xl font-semibold">Nestify</span>
          </Link>
          <p className="max-w-sm text-sm text-sand-300">
            A transparent rental marketplace connecting tenants and property owners — discover, book and pay for
            your next home with confidence.
          </p>
          <div className="flex gap-3 pt-2">
            {[FaFacebookF, FaXTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-800 text-sand-100 transition hover:bg-sand-500 hover:text-forest-950"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-3 font-display text-base font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-sand-300">
            <li><Link to="/" className="hover:text-sand-50">Home</Link></li>
            <li><Link to="/all-properties" className="hover:text-sand-50">All Properties</Link></li>
            <li><Link to="/login" className="hover:text-sand-50">Login</Link></li>
            <li><Link to="/register" className="hover:text-sand-50">Register</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 font-display text-base font-semibold">Contact</h4>
          <ul className="space-y-2 text-sm text-sand-300">
            <li>support@nestify.com</li>
            <li>+880 1234-567890</li>
            <li>Dhaka, Bangladesh</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-forest-800 py-5 text-center text-xs text-sand-400">
        © {new Date().getFullYear()} Nestify. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
