import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/common/Button';
import { User, MapPin, Linkedin, Github, Phone, Plus, X, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProfilePage() {
    const { userProfile, updateUserProfile } = useAuth();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        location: '',
        linkedIn: '',
        github: '',
        targetRole: '',
        skills: [],
        education: []
    });

    const [newSkill, setNewSkill] = useState('');

    useEffect(() => {
        if (userProfile) {
            setFormData({
                name: userProfile.name || '',
                phone: userProfile.phone || '',
                location: userProfile.location || '',
                linkedIn: userProfile.linkedIn || '',
                github: userProfile.github || '',
                targetRole: userProfile.targetRole || '',
                skills: userProfile.skills || [],
                education: userProfile.education || []
            });
        }
    }, [userProfile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAddSkill = (e) => {
        e.preventDefault();
        if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
            setFormData(prev => ({
                ...prev,
                skills: [...prev.skills, newSkill.trim()]
            }));
            setNewSkill('');
        }
    };

    const removeSkill = (skillToRemove) => {
        setFormData(prev => ({
            ...prev,
            skills: prev.skills.filter(skill => skill !== skillToRemove)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            await updateUserProfile(formData);
            toast.success('Profile updated successfully!');
        } catch (error) {
            console.error(error);
            toast.error('Failed to update profile.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-navy-900">My Profile</h1>
                <Button onClick={handleSubmit} isLoading={loading} className="gap-2">
                    <Save size={18} /> Save Changes
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Col: Basic Info */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-navy-900 mb-6 border-b border-slate-100 pb-2">Personal Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-3 top-2.5 text-slate-400 h-5 w-5" />
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="pl-10 w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                        placeholder="Your Name"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    value={userProfile?.email || ''}
                                    disabled
                                    className="w-full rounded-lg border-slate-300 bg-slate-50 text-slate-500 cursor-not-allowed"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-2.5 text-slate-400 h-5 w-5" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="pl-10 w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                            </div>

                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-2.5 text-slate-400 h-5 w-5" />
                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        className="pl-10 w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                        placeholder="City, Country"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">LinkedIn URL</label>
                                <div className="relative">
                                    <Linkedin className="absolute left-3 top-2.5 text-slate-400 h-5 w-5" />
                                    <input
                                        type="url"
                                        name="linkedIn"
                                        value={formData.linkedIn}
                                        onChange={handleChange}
                                        className="pl-10 w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                        placeholder="https://linkedin.com/in/..."
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">GitHub URL</label>
                                <div className="relative">
                                    <Github className="absolute left-3 top-2.5 text-slate-400 h-5 w-5" />
                                    <input
                                        type="url"
                                        name="github"
                                        value={formData.github}
                                        onChange={handleChange}
                                        className="pl-10 w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                        placeholder="https://github.com/..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-navy-900 mb-6 border-b border-slate-100 pb-2">Career Goals</h2>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Target Role</label>
                            <input
                                type="text"
                                name="targetRole"
                                value={formData.targetRole}
                                onChange={handleChange}
                                className="w-full rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500"
                                placeholder="e.g. Frontend Developer, Data Scientist"
                            />
                        </div>
                    </div>
                </div>

                {/* Right Col: Skills & Education */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-lg font-bold text-navy-900 mb-4 border-b border-slate-100 pb-2">Skills</h2>

                        <form onSubmit={handleAddSkill} className="flex gap-2 mb-4">
                            <input
                                type="text"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                className="flex-1 rounded-lg border-slate-300 focus:ring-violet-500 focus:border-violet-500 text-sm"
                                placeholder="Add a skill..."
                            />
                            <Button type="submit" size="sm" variant="secondary" disabled={!newSkill.trim()}>
                                <Plus size={16} />
                            </Button>
                        </form>

                        <div className="flex flex-wrap gap-2">
                            {formData.skills.map((skill, idx) => (
                                <span key={idx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-violet-100 text-violet-800">
                                    {skill}
                                    <button
                                        type="button"
                                        onClick={() => removeSkill(skill)}
                                        className="ml-1.5 inline-flex items-center justify-center text-violet-400 hover:text-violet-600 focus:outline-none"
                                    >
                                        <X size={14} />
                                    </button>
                                </span>
                            ))}
                            {formData.skills.length === 0 && (
                                <p className="text-sm text-slate-400 italic">No skills added yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
