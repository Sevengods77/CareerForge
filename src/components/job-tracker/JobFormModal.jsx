import React, { useState, useEffect } from 'react';
import { X, Save, Trash2 } from 'lucide-react';
import Button from '../common/Button';

const JobFormModal = ({ isOpen, onClose, onSubmit, initialData, onDelete }) => {
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        status: 'applied',
        location: '',
        salary: '',
        jobUrl: '',
        dateApplied: new Date().toISOString().split('T')[0],
        notes: '',
        priority: 'medium'
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...initialData,
                dateApplied: initialData.dateApplied ? new Date(initialData.dateApplied).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
            });
        } else {
            setFormData({
                company: '',
                role: '',
                status: 'applied',
                location: '',
                salary: '',
                jobUrl: '',
                dateApplied: new Date().toISOString().split('T')[0],
                notes: '',
                priority: 'medium'
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                    <h2 className="text-xl font-bold text-navy-900">
                        {initialData ? 'Edit Job' : 'Add New Job'}
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Company *</label>
                            <input
                                type="text"
                                required
                                className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                placeholder="e.g. Google"
                            />
                        </div>

                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Role *</label>
                            <input
                                type="text"
                                required
                                className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                placeholder="e.g. Senior Product Designer"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                            <select
                                className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            >
                                <option value="applied">Applied</option>
                                <option value="screening">Screening</option>
                                <option value="interview">Interviewing</option>
                                <option value="offer">Offer</option>
                                <option value="rejected">Rejected</option>
                                <option value="withdrawn">Withdrawn</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Date Applied</label>
                            <input
                                type="date"
                                className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                value={formData.dateApplied}
                                onChange={(e) => setFormData({ ...formData, dateApplied: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                            <input
                                type="text"
                                className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                placeholder="e.g. Remote / NYC"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Salary</label>
                            <input
                                type="text"
                                className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                value={formData.salary}
                                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                                placeholder="e.g. $120k - $150k"
                            />
                        </div>

                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Job Link</label>
                            <input
                                type="url"
                                className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                value={formData.jobUrl}
                                onChange={(e) => setFormData({ ...formData, jobUrl: e.target.value })}
                                placeholder="https://..."
                            />
                        </div>

                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
                            <textarea
                                className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                rows={3}
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                placeholder="Enter notes about the role, interview thoughts, etc."
                            />
                        </div>
                    </div>
                </form>

                <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-between">
                    {initialData && onDelete ? (
                        <Button variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={onDelete}>
                            <Trash2 size={18} className="mr-2" /> Delete
                        </Button>
                    ) : (
                        <div></div> // Spacer
                    )}
                    <div className="flex gap-3">
                        <Button variant="ghost" onClick={onClose}>Cancel</Button>
                        <Button onClick={handleSubmit}>
                            <Save size={18} className="mr-2" /> Save Job
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobFormModal;
