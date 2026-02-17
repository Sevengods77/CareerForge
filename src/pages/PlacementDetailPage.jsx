import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePlacement } from '../hooks/usePlacement';
import { ArrowLeft, CheckCircle, Circle, Trash2, Loader } from 'lucide-react';
import Button from '../components/common/Button';
import { clsx } from 'clsx';

export default function PlacementDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { analyses, updateChecklist, deleteAnalysis } = usePlacement();

    // Analyses might be empty initially if loading, handled by parent loading state usually, but here we can check find
    const analysis = analyses.find(a => a.id === id);

    if (!analysis) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader className="animate-spin text-emerald-600" size={40} />
            </div>
        );
    }

    const handleDelete = async () => {
        if (window.confirm("Are you sure you want to delete this analysis?")) {
            await deleteAnalysis(id);
            navigate('/dashboard/placement');
        }
    };

    const toggleItem = (itemKey, currentVal) => {
        updateChecklist(id, itemKey, !currentVal);
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="mb-8">
                <button
                    onClick={() => navigate('/dashboard/placement')}
                    className="flex items-center text-slate-500 hover:text-navy-900 mb-4 transition-colors"
                >
                    <ArrowLeft size={16} className="mr-1" /> Back to Dashboard
                </button>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-navy-900">{analysis.role}</h1>
                        <p className="text-lg text-slate-500">{analysis.company}</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm text-slate-500 font-medium uppercase tracking-wide">Readiness Score</p>
                            <p className="text-3xl font-bold text-emerald-600">{analysis.progress}%</p>
                        </div>
                        <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={handleDelete}>
                            <Trash2 size={20} />
                        </Button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Skills Detected */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <h3 className="font-bold text-navy-900 mb-4">Detected Skills</h3>
                        <div className="flex flex-wrap gap-2">
                            {Object.keys(analysis.detectedSkills || {}).map(category => (
                                analysis.detectedSkills[category].map(skill => (
                                    <span key={skill} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm capitalize">
                                        {skill}
                                    </span>
                                ))
                            ))}
                            {Object.keys(analysis.detectedSkills || {}).every(k => analysis.detectedSkills[k].length === 0) && (
                                <span className="text-slate-400 text-sm italic">No specific skills detected in JD.</span>
                            )}
                        </div>
                    </div>

                    <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100">
                        <h3 className="font-bold text-emerald-800 mb-2">Base Score Analysis</h3>
                        <div className="space-y-2 text-sm text-emerald-700">
                            <p>Initial analysis based on JD match and complexity: <span className="font-bold">{analysis.baseScore || 0}/100</span></p>
                            <p>Complete the checklist items to improve your readiness!</p>
                        </div>
                    </div>
                </div>

                {/* Right: Study Plan */}
                <div className="lg:col-span-2 space-y-8">
                    {analysis.rounds?.map((round, idx) => (
                        <div key={idx} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                                <h3 className="font-bold text-navy-900">Round {round.round}: {round.title}</h3>
                            </div>
                            <div className="divide-y divide-slate-100">
                                {round.items.map((item, i) => {
                                    const itemKey = item.substring(0, 20).replace(/[^a-zA-Z0-9]/g, '');
                                    const isChecked = analysis.checklist?.[itemKey] || false;

                                    return (
                                        <div
                                            key={i}
                                            onClick={() => toggleItem(itemKey, isChecked)}
                                            className={clsx(
                                                "px-6 py-4 flex items-start gap-4 cursor-pointer hover:bg-slate-50 transition-colors",
                                                isChecked ? "bg-emerald-50/30" : ""
                                            )}
                                        >
                                            <button className={clsx(
                                                "mt-1 shrink-0 transition-colors",
                                                isChecked ? "text-emerald-500" : "text-slate-300"
                                            )}>
                                                {isChecked ? <CheckCircle size={20} className="fill-emerald-100" /> : <Circle size={20} />}
                                            </button>
                                            <span className={clsx(
                                                "text-sm leading-relaxed transition-colors select-none",
                                                isChecked ? "text-slate-500 line-through" : "text-slate-700"
                                            )}>
                                                {item}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
