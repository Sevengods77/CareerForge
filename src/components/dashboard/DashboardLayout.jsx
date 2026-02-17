import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';

const DashboardLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 1024;
            setIsMobile(mobile);
            if (mobile) setSidebarOpen(false);
            else setSidebarOpen(true);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

    return (
        <div className="min-h-screen bg-slate-50 flex">
            <Sidebar
                isOpen={sidebarOpen}
                toggleSidebar={toggleSidebar}
                mobile={isMobile}
            />

            <div
                className={`flex-1 flex flex-col transition-all duration-300 ${!isMobile && sidebarOpen ? 'ml-64' : !isMobile ? 'ml-20' : 'ml-0'
                    }`}
            >
                {/* Mobile Header */}
                {isMobile && (
                    <header className="bg-white border-b border-slate-200 h-16 flex items-center px-4 sticky top-0 z-30">
                        <button onClick={toggleSidebar} className="p-2 -ml-2 text-slate-600">
                            <Menu size={24} />
                        </button>
                        <span className="ml-2 font-bold text-lg text-slate-800">CareerForge</span>
                    </header>
                )}

                <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
