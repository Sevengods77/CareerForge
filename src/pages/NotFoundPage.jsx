import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
            <h1 className="text-6xl font-bold text-navy-900 mb-4">404</h1>
            <p className="text-xl text-slate-600 mb-8">Page not found</p>
            <Link to="/" className="text-violet-600 hover:text-violet-700 font-medium">
                Go back home
            </Link>
        </div>
    );
}
