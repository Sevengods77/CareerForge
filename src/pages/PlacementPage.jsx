import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { LayoutDashboard, Sparkles, History, Target, BookOpen } from 'lucide-react';
import { clsx } from 'clsx';

const PlacementPage = () => {
    const subNav = [
        { name: 'Dashboard', path: '/dashboard/placement', icon: LayoutDashboard, end: true },
        { name: 'JD Analyzer', path: '/dashboard/placement/analyzer', icon: Sparkles },
        { name: 'History', path: '/dashboard/placement/history', icon: History },
        { name: 'Practice', path: '/dashboard/placement/practice', icon: Target },
        { name: 'Resources', path: '/dashboard/placement/resources', icon: BookOpen },
    ];

    return (
        <div className="h-full flex flex-col">
            {/* Sub-header Navigation */}
            <div className="bg-white border-b border-slate-200 px-6 overflow-x-auto no-scrollbar">
                <nav className="flex gap-8 min-w-max">
                    {subNav.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.end}
                            className={({ isActive }) => clsx(
                                "flex items-center gap-2 py-4 px-1 border-b-2 text-sm font-semibold transition-all whitespace-nowrap",
                                isActive
                                    ? "border-violet-600 text-violet-600"
                                    : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                            )}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.name}
                        </NavLink>
                    ))}
                </nav>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
                <Outlet />
            </div>
        </div>
    );
};

export default PlacementPage;
