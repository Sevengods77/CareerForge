import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Briefcase, Mail, Settings } from 'lucide-react';
import { clsx } from 'clsx';

const JobTrackerPage = () => {
    const subNav = [
        { name: 'Dashboard', path: '/dashboard/jobs', icon: Briefcase, end: true },
        { name: 'Daily Digest', path: '/dashboard/jobs/digest', icon: Mail },
        { name: 'Settings', path: '/dashboard/jobs/settings', icon: Settings },
    ];

    return (
        <div className="h-full flex flex-col">
            {/* Sub-header Navigation */}
            <div className="bg-white border-b border-slate-200 px-6">
                <nav className="flex gap-8">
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

export default JobTrackerPage;
