import React, { useMemo } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useJobs } from '../hooks/useJobs';
import { usePlacement } from '../hooks/usePlacement';
import { useResume } from '../hooks/useResume';
import StatsCard from '../components/dashboard/StatsCard';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import QuickActions from '../components/dashboard/QuickActions';
import { Briefcase, Calendar, CheckCircle, FileText, TrendingUp, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
    const { userProfile } = useAuth();
    const { jobs } = useJobs();
    const { analyses } = usePlacement();
    const { resumes } = useResume();

    // --- Calculate Stats ---
    const stats = useMemo(() => {
        const totalJobs = jobs.length;
        const interviews = jobs.filter(j => j.status === 'Interview').length;

        // Use the latest analysis for the score
        const latestAnalysis = analyses.length > 0 ? analyses[0] : null;
        const readinessScore = latestAnalysis ? Math.round(latestAnalysis.finalScore || 0) : 0;

        const totalResumes = resumes.length;

        return [
            {
                title: "Jobs Applied",
                value: totalJobs,
                icon: Briefcase,
                color: "blue",
                trend: "neutral",
                trendValue: "Total"
            },
            {
                title: "Interviews",
                value: interviews,
                icon: Calendar,
                color: interviews > 0 ? "emerald" : "orange",
                trend: interviews > 0 ? "up" : "neutral",
                trendValue: "Scheduled"
            },
            {
                title: "Readiness Score",
                value: `${readinessScore}%`,
                icon: CheckCircle,
                color: readinessScore >= 80 ? "emerald" : readinessScore >= 50 ? "orange" : "red",
                trend: "neutral",
                trendValue: "Latest"
            },
            {
                title: "Resumes Built",
                value: totalResumes,
                icon: FileText,
                color: "violet",
                trend: "neutral",
                trendValue: "Total"
            },
        ];
    }, [jobs, analyses, resumes]);

    // --- Generate Activity Feed ---
    const recentActivities = useMemo(() => {
        const activities = [];

        // Add Job Activities
        jobs.forEach(job => {
            activities.push({
                type: 'job',
                title: `Applied to ${job.role} at ${job.company}`,
                timestamp: job.dateApplied?.toDate ? job.dateApplied.toDate() : new Date(job.dateApplied || Date.now()),
                rawDate: job.dateApplied?.toDate ? job.dateApplied.toDate() : new Date(job.dateApplied || Date.now())
            });
        });

        // Add Placement Activities
        analyses.forEach(analysis => {
            activities.push({
                type: 'placement',
                title: `Completed Readiness Analysis for ${analysis.targetRole}`,
                timestamp: analysis.createdAt?.toDate ? analysis.createdAt.toDate() : new Date(analysis.createdAt || Date.now()),
                rawDate: analysis.createdAt?.toDate ? analysis.createdAt.toDate() : new Date(analysis.createdAt || Date.now())
            });
        });

        // Add Resume Activities
        resumes.forEach(resume => {
            activities.push({
                type: 'resume',
                title: `Updated resume: ${resume.title}`,
                timestamp: resume.updatedAt?.toDate ? resume.updatedAt.toDate() : new Date(resume.updatedAt || Date.now()),
                rawDate: resume.updatedAt?.toDate ? resume.updatedAt.toDate() : new Date(resume.updatedAt || Date.now())
            });
        });

        // Sort by date desc and take top 5
        return activities
            .sort((a, b) => b.rawDate - a.rawDate)
            .slice(0, 5)
            .map(a => ({
                ...a,
                timestamp: a.rawDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
            }));
    }, [jobs, analyses, resumes]);

    return (
        <div className="max-w-7xl mx-auto">
            {/* Welcome Banner */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-2xl md:text-3xl font-bold text-navy-900">
                    Good morning, {userProfile?.name?.split(' ')[0] || 'there'}! 👋
                </h1>
                <p className="text-slate-500 mt-1">Here's what's happening with your career search today.</p>
            </motion.div>

            {/* Quick Actions */}
            <QuickActions />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <StatsCard {...stat} />
                    </motion.div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Progress & Charts */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Progress Section */}
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-navy-900">Application Funnel</h3>
                            <Link to="/dashboard/jobs" className="text-sm text-violet-600 hover:text-violet-700 font-medium flex items-center">
                                View Board <Briefcase size={16} className="ml-1" />
                            </Link>
                        </div>

                        {jobs.length > 0 ? (
                            <div className="grid grid-cols-4 gap-4 text-center">
                                {['Applied', 'Interview', 'Offer', 'Rejected'].map((status) => {
                                    const count = jobs.filter(j => j.status === status).length;
                                    return (
                                        <div key={status} className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                                            <div className="text-2xl font-bold text-navy-900">{count}</div>
                                            <div className="text-xs text-slate-500 uppercase tracking-wider mt-1">{status}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="h-48 flex flex-col items-center justify-center bg-slate-50 rounded-lg border border-slate-100 border-dashed text-slate-400">
                                <TrendingUp size={32} className="mb-2 opacity-50" />
                                <p>Start applying to jobs to see your funnel stats.</p>
                                <Link to="/dashboard/jobs" className="mt-2 text-sm text-violet-600 font-medium">Go to Job Tracker</Link>
                            </div>
                        )}
                    </div>

                    {/* Tips Card */}
                    <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-xl p-6 text-white shadow-lg">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
                                <AlertCircle size={24} className="text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">Weekly Focus</h3>
                                <p className="text-violet-100 text-sm leading-relaxed">
                                    {jobs.length === 0
                                        ? "Your journey starts here! Try adding your first job application or creating a resume."
                                        : "Consistency is key. Aim to apply to 5 jobs this week and update your resume for each role."
                                    }
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Activity Feed */}
                <div className="lg:col-span-1">
                    <ActivityFeed activities={recentActivities} />
                </div>
            </div>
        </div>
    );
}
