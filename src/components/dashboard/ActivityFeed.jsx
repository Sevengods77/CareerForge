import React from 'react';
import { CheckCircle, Briefcase, FileText, GraduationCap } from 'lucide-react';

const ActivityFeed = ({ activities = [] }) => {
    if (!activities.length) {
        return (
            <div className="bg-white rounded-xl border border-slate-200 p-6 h-full">
                <h3 className="text-lg font-bold text-navy-900 mb-4">Recent Activity</h3>
                <div className="flex flex-col items-center justify-center h-48 text-center text-slate-500">
                    <p>No recent activity.</p>
                    <p className="text-sm">Start tracking jobs or building your resume!</p>
                </div>
            </div>
        );
    }

    const getIcon = (type) => {
        switch (type) {
            case 'job': return <Briefcase size={16} />;
            case 'resume': return <FileText size={16} />;
            case 'placement': return <GraduationCap size={16} />;
            default: return <CheckCircle size={16} />;
        }
    };

    const getColor = (type) => {
        switch (type) {
            case 'job': return 'bg-blue-100 text-blue-600';
            case 'resume': return 'bg-violet-100 text-violet-600';
            case 'placement': return 'bg-emerald-100 text-emerald-600';
            default: return 'bg-slate-100 text-slate-600';
        }
    };

    return (
        <div className="bg-white rounded-xl border border-slate-200 p-6 h-full">
            <h3 className="text-lg font-bold text-navy-900 mb-6">Recent Activity</h3>
            <div className="space-y-6">
                {activities.map((activity, idx) => (
                    <div key={idx} className="flex gap-4 relative">
                        {idx !== activities.length - 1 && (
                            <div className="absolute top-8 left-4 bottom-[-24px] w-0.5 bg-slate-100"></div>
                        )}
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 ${getColor(activity.type)}`}>
                            {getIcon(activity.type)}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-navy-900">{activity.title}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{activity.timestamp}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ActivityFeed;
