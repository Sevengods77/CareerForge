import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { History as HistoryIcon, Calendar, Building2, Briefcase, TrendingUp, Trash2, FileText, AlertCircle, ArrowRight } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import { getHistory, deleteAnalysis } from '../../components/placement/services/storageService';

export default function History() {
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = () => {
        setLoading(true);
        const saved = getHistory();
        // Sort by date latest first
        saved.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setHistory(saved);
        setLoading(false);
    };

    const handleDelete = (e, id) => {
        e.stopPropagation();
        if (window.confirm("Are you sure you want to delete this analysis?")) {
            deleteAnalysis(id);
            loadHistory();
        }
    };

    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-violet-600 text-white rounded-xl shadow-lg shadow-violet-200">
                        <HistoryIcon className="w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black text-slate-900">Analysis History</h1>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Track your roadmaps over time</p>
                    </div>
                </div>
                <Button variant="primary" onClick={() => navigate('/dashboard/placement/analyzer')}>
                    New Analysis
                </Button>
            </div>

            {loading ? (
                <div className="text-center py-20">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-violet-600 border-t-transparent mb-4"></div>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Loading history...</p>
                </div>
            ) : history.length === 0 ? (
                <Card className="border-dashed border-2 py-20 text-center bg-slate-50/50">
                    <CardContent className="space-y-6">
                        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                            <FileText className="w-10 h-10" />
                        </div>
                        <div className="max-w-xs mx-auto">
                            <h3 className="text-xl font-bold text-slate-800 mb-2">No Analyses Found</h3>
                            <p className="text-sm text-slate-500 mb-8 font-medium">Your preparation roadmaps will appear here once you analyze a job description.</p>
                            <Button variant="primary" onClick={() => navigate('/dashboard/placement/analyzer')} className="w-full">
                                Get Started
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {history.map((entry) => (
                        <Card
                            key={entry.id}
                            className="group hover:border-violet-600 transition-all cursor-pointer bg-white overflow-visible relative"
                            onClick={() => navigate(`/dashboard/placement/results?id=${entry.id}`)}
                        >
                            <CardContent className="p-6">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-violet-50 transition-colors">
                                        <Building2 className="w-6 h-6 text-slate-400 group-hover:text-violet-600" />
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                                        <span className={`px-2 py-1 rounded-lg text-[10px] font-black border uppercase tracking-wider ${entry.finalScore >= 80 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                                entry.finalScore >= 50 ? 'bg-amber-50 text-amber-700 border-amber-200' :
                                                    'bg-red-50 text-red-700 border-red-200'
                                            }`}>
                                            Ready: {entry.finalScore}%
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-1 mb-6">
                                    <h3 className="text-xl font-black text-slate-900 line-clamp-1">{entry.company || 'Unknown Company'}</h3>
                                    <p className="text-xs font-bold text-slate-500 flex items-center gap-1">
                                        <Briefcase className="w-3 h-3" /> {entry.role || 'Position Not Specified'}
                                    </p>
                                </div>

                                <div className="space-y-4 pt-4 border-t border-slate-50">
                                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" /> {formatDate(entry.createdAt)}
                                        </span>
                                        <span className="flex items-center gap-1 text-violet-600 group-hover:translate-x-1 transition-transform">
                                            View Report <ArrowRight className="w-3 h-3" />
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={(e) => handleDelete(e, entry.id)}
                                    className="absolute -top-2 -right-2 w-8 h-8 bg-white text-slate-400 hover:text-red-600 rounded-full border shadow-sm flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 z-10"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            <div className="mt-12 p-8 rounded-2xl bg-slate-900 text-white relative overflow-hidden">
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="max-w-md">
                        <div className="inline-block px-3 py-1 rounded-lg bg-violet-600 text-[10px] font-bold uppercase tracking-widest mb-4">Pro Tip</div>
                        <h3 className="text-2xl font-black mb-2">Track Your Progress</h3>
                        <p className="text-slate-400 text-sm font-medium leading-relaxed">
                            Analyses are stored locally in your browser. Revisit them to update your skill status and see your readiness score climb as you prepare.
                        </p>
                    </div>
                    <TrendingUp className="w-24 h-24 text-white/5 absolute -right-4 -bottom-4 md:static md:w-32 md:h-32" />
                </div>
            </div>
        </div>
    );
}
