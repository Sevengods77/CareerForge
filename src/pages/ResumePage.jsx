import React from 'react';
import { useResume } from '../hooks/useResume';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { Plus, FileText, Edit2, Trash2, Loader, Clock } from 'lucide-react';
import { clsx } from 'clsx';

export default function ResumePage() {
    const { resumes, loading, deleteResume } = useResume();
    const navigate = useNavigate();

    const handleDelete = async (e, id) => {
        e.preventDefault(); // Prevent navigation
        if (window.confirm("Are you sure you want to delete this resume?")) {
            await deleteResume(id);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader className="animate-spin text-violet-600" size={40} />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-navy-900">My Resumes</h1>
                    <p className="text-slate-500">Create and manage your ATS-friendly resumes</p>
                </div>
                <Button onClick={() => navigate('/dashboard/resume/new')} className="bg-violet-600 hover:bg-violet-700">
                    <Plus size={20} className="mr-2" /> Create Resume
                </Button>
            </div>

            {resumes.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                    <div className="w-16 h-16 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <FileText size={32} />
                    </div>
                    <h2 className="text-xl font-bold text-navy-900 mb-2">No resumes yet</h2>
                    <p className="text-slate-500 max-w-md mx-auto mb-8">
                        Create your professional resume with our ATS-optimized builder and AI suggestions.
                    </p>
                    <Button onClick={() => navigate('/dashboard/resume/new')} className="bg-violet-600 hover:bg-violet-700">
                        Create Your First Resume
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {resumes.map(resume => (
                        <Link
                            key={resume.id}
                            to={`/dashboard/resume/${resume.id}`}
                            className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow group relative flex flex-col h-full"
                        >
                            <div className="flex-1">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="h-12 w-12 rounded-lg bg-violet-50 flex items-center justify-center text-violet-600 font-bold">
                                        <FileText size={24} />
                                    </div>
                                    {/* Actions */}
                                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={(e) => handleDelete(e, resume.id)}
                                            className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded"
                                            title="Delete"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>

                                <h3 className="font-bold text-lg text-navy-900 mb-1 line-clamp-1">{resume.title || 'Untitled Resume'}</h3>
                                <p className="text-sm text-slate-500 mb-4">{resume.personalInfo?.role || 'No role defined'}</p>

                                <div className="flex items-center justify-between text-xs text-slate-400 mt-auto">
                                    <span className="flex items-center gap-1">
                                        <Clock size={12} />
                                        {resume.updatedAt?.toDate ? new Date(resume.updatedAt.toDate()).toLocaleDateString() : 'Just now'}
                                    </span>
                                    <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600 capitalize">{resume.template || 'Modern'}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
