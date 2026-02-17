import React from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import { useAuth } from '../../hooks/useAuth';

const Navbar = () => {
    const { currentUser } = useAuth();

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="bg-violet-600 p-1.5 rounded-lg">
                            <span className="text-white font-bold text-xl">CF</span>
                        </div>
                        <span className="font-bold text-xl text-slate-900">CareerForge</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-slate-600 hover:text-violet-600 font-medium transition-colors">Features</a>
                        <a href="#pricing" className="text-slate-600 hover:text-violet-600 font-medium transition-colors">Pricing</a>

                        <div className="flex items-center gap-4">
                            {currentUser ? (
                                <Link to="/dashboard">
                                    <Button variant="primary">Go to Dashboard</Button>
                                </Link>
                            ) : (
                                <>
                                    <Link to="/login" className="text-slate-600 hover:text-violet-600 font-medium">Login</Link>
                                    <Link to="/signup">
                                        <Button variant="primary">Get Started</Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
