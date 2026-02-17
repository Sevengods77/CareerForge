import React, { useState } from 'react';
import { X, Save, Sparkles } from 'lucide-react';
import Button from '../common/Button';

const AnalysisModal = ({ isOpen, onClose, onSubmit }) => {
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        jdText: ''
    });
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        await onSubmit(formData);
        setFormData({ company: '', role: '', jdText: '' });
        setLoading(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-violet-50 to-white">
                    <div className="flex items-center gap-2">
                        <div className="bg-violet-100 p-2 rounded-lg text-violet-600">
                            <Sparkles size={20} />
                        </div>
                        <h2 className="text-xl font-bold text-navy-900">
                            New Placement Analysis
                        </h2>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-4">
                    <p className="text-sm text-slate-500 mb-4">
                        Paste a Job Description (JD) to generate a personalized preparation plan and interview checklist.
                    </p>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Company</label>
                        <input
                            type="text"
                            required
                            className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            placeholder="e.g. Amazon"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                        <input
                            type="text"
                            required
                            className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            placeholder="e.g. SDE-1"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Job Description</label>
                        <textarea
                            required
                            className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500 font-mono text-sm"
                            rows={8}
                            value={formData.jdText}
                            onChange={(e) => setFormData({ ...formData, jdText: e.target.value })}
                            placeholder="Paste the full job description here..."
                        />
                        <p className="text-xs text-slate-400 mt-1">
                            Minimum 100 characters recommended for best results.
                        </p>
                    </div>
                </form>

                <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
                    <Button variant="ghost" onClick={onClose} disabled={loading}>Cancel</Button>
                    <Button onClick={handleSubmit} isLoading={loading}>
                        Generate Plan
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default AnalysisModal;
