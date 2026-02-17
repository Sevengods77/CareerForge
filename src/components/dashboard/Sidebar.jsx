import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Briefcase,
    GraduationCap,
    FileText,
    User,
    LogOut,
    ChevronsLeft,
    ChevronsRight,
    Menu
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { clsx } from 'clsx';

const Sidebar = ({ isOpen, toggleSidebar, mobile }) => {
    const { logout, userProfile } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, end: true },
        { name: 'Job Tracker', path: '/dashboard/jobs', icon: Briefcase },
        { name: 'Placement Prep', path: '/dashboard/placement', icon: GraduationCap },
        { name: 'Resume Builder', path: '/dashboard/resume', icon: FileText },
        { name: 'My Profile', path: '/dashboard/profile', icon: User },
    ];

    const sidebarClasses = clsx(
        "fixed top-0 left-0 z-40 h-screen bg-navy-900 text-white transition-all duration-300 ease-in-out flex flex-col",
        {
            "w-64": isOpen && !mobile,
            "w-20": !isOpen && !mobile,
            "translate-x-0 w-64": mobile && isOpen,
            "-translate-x-full": mobile && !isOpen
        }
    );

    return (
        <>
            {/* Mobile Overlay */}
            {mobile && isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-30"
                    onClick={toggleSidebar}
                />
            )}

            <aside className={sidebarClasses}>
                {/* Header */}
                <div className="flex h-16 items-center justify-between px-4 border-b border-navy-800">
                    <div className={clsx("flex items-center gap-2 font-bold text-lg text-emerald-400 overflow-hidden", !isOpen && "justify-center w-full")}>
                        <div className="bg-violet-600 p-1.5 rounded-lg shrink-0">
                            <span className="text-white text-xl">CF</span>
                        </div>
                        {isOpen && <span className="whitespace-nowrap">CareerForge</span>}
                    </div>
                    {!mobile && isOpen && (
                        <button onClick={toggleSidebar} className="text-slate-400 hover:text-white">
                            <ChevronsLeft size={20} />
                        </button>
                    )}
                </div>

                {!mobile && !isOpen && (
                    <div className="flex justify-center py-4 border-b border-navy-800">
                        <button onClick={toggleSidebar} className="text-slate-400 hover:text-white">
                            <ChevronsRight size={20} />
                        </button>
                    </div>
                )}

                {/* Nav Items */}
                <div className="flex-1 overflow-y-auto py-4">
                    <nav className="flex flex-col gap-1 px-2">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.end}
                                className={({ isActive }) => clsx(
                                    "flex items-center gap-3 px-3 py-3 rounded-lg transition-colors group relative",
                                    isActive
                                        ? "bg-violet-600 text-white"
                                        : "text-slate-400 hover:bg-navy-800 hover:text-white",
                                    !isOpen && "justify-center"
                                )}
                                title={!isOpen ? item.name : ""}
                            >
                                <item.icon size={22} className="shrink-0" />
                                {isOpen && <span className="truncate">{item.name}</span>}

                                {/* Tooltip for collapsed state */}
                                {!isOpen && !mobile && (
                                    <div className="absolute left-full ml-2 px-2 py-1 bg-navy-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                                        {item.name}
                                    </div>
                                )}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                {/* User Footer */}
                <div className="border-t border-navy-800 p-4">
                    <div className={clsx("flex items-center gap-3", !isOpen && "justify-center")}>
                        <div className="h-10 w-10 rounded-full bg-navy-700 flex items-center justify-center text-violet-400 shrink-0">
                            {userProfile?.photoURL ? (
                                <img src={userProfile.photoURL} alt="User" className="h-full w-full rounded-full object-cover" />
                            ) : (
                                <User size={20} />
                            )}
                        </div>
                        {isOpen && (
                            <div className="flex-1 overflow-hidden">
                                <p className="font-medium truncate">{userProfile?.name || 'User'}</p>
                                <button
                                    onClick={handleLogout}
                                    className="text-xs text-slate-400 hover:text-red-400 flex items-center gap-1 mt-0.5"
                                >
                                    <LogOut size={12} /> Sign out
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
