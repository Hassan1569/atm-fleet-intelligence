import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center mt-20">
      <h1 className="text-4xl font-bold text-white mb-4">404</h1>
      <p className="text-slate-400 mb-8">The page you are looking for does not exist.</p>
      <Link to="/" className="bg-brand-500 hover:bg-brand-600 text-white px-6 py-2 rounded-md transition-colors">
        Return to Dashboard
      </Link>
    </div>
  );
}