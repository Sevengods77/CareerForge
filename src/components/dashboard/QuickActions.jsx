import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, FileText, GraduationCap } from 'lucide-react';

const QuickActions = () => {
    const actions = [
        {
            title: "Add Job Application",
            icon: Plus,
            path: "/dashboard/jobs/new",
            color: "bg-blue-600 hover:bg-blue-700",
        },
        {
            title: "Create New Resume",
            icon: FileText,
            path: "/dashboard/resume/new",
            color: "bg-violet-600 hover:bg-violet-700",
        },
        {
            title: "Continue Prep",
            icon: GraduationCap,
            path: "/dashboard/placement",
            color: "bg-emerald-600 hover:bg-emerald-700",
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {actions.map((action, idx) => (
                <Link
                    key={idx}
                    to={action.path}
                    className={`${action.color} text-white p-4 rounded-xl shadow-sm flex items-center justify-between transition-transform hover:scale-[1.02] active:scale-[0.98]`}
                >
                    <span className="font-semibold">{action.title}</span>
                    <div className="bg-white/20 p-2 rounded-lg">
                        <action.icon size={20} />
                    </div>
                </Link>
            ))}
        </div>
    );
};

export default QuickActions;
