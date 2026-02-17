import React, { useState } from 'react';
import { useResumeContext } from './context/ResumeContext';
import Button from './ui/Button';
import { Printer, Copy, AlertTriangle, Globe, Github, Check } from 'lucide-react';

const ResumePreview = () => {
    const { resumeData, selectedTemplate, selectedColor } = useResumeContext(); // Updated hook
    const [showCopySuccess, setShowCopySuccess] = useState(false);

    // ... Copy Logic ...

    return (
        <div className="bg-white shadow-lg max-w-[210mm] mx-auto min-h-[297mm] p-[15mm] text-gray-900 leading-normal"
            style={{
                fontFamily: selectedTemplate === 'classic' ? 'serif' : selectedTemplate === 'minimal' ? 'monospace' : 'sans-serif',
            }}>

            {/* Header */}
            <header className="pb-6 mb-6 border-b-2" style={{ borderColor: selectedColor }}>
                <h1 className="text-4xl font-bold mb-2 uppercase tracking-wide" style={{ color: selectedColor }}>
                    {resumeData.personalInfo.fullName || "Your Name"}
                </h1>
                <div className="text-sm text-gray-600 flex flex-wrap gap-3">
                    {resumeData.personalInfo.email && <span>{resumeData.personalInfo.email}</span>}
                    {resumeData.personalInfo.phone && <span>| {resumeData.personalInfo.phone}</span>}
                    {resumeData.personalInfo.location && <span>| {resumeData.personalInfo.location}</span>}
                </div>
            </header>

            {/* Summary */}
            {resumeData.summary && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-2" style={{ color: selectedColor }}>Summary</h2>
                    <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap">{resumeData.summary}</p>
                </section>
            )}

            {/* Experience */}
            {resumeData.experience.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: selectedColor }}>Experience</h2>
                    <div className="space-y-4">
                        {resumeData.experience.map((exp, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-gray-900">{exp.company}</h3>
                                    <span className="text-xs text-gray-500 font-medium">{exp.duration}</span>
                                </div>
                                <div className="text-sm italic mb-2" style={{ color: selectedColor }}>{exp.role}</div>
                                <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects (if any) */}
            {resumeData.projects.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: selectedColor }}>Projects</h2>
                    {resumeData.projects.map((proj, i) => (
                        <div key={i} className="mb-4">
                            <h3 className="font-bold text-gray-900">{proj.name}</h3>
                            <p className="text-sm text-gray-800 leading-relaxed">{proj.description}</p>
                        </div>
                    ))}
                </section>
            )}

            {/* Education */}
            {resumeData.education.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: selectedColor }}>Education</h2>
                    {resumeData.education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <h3 className="font-bold text-gray-900">{edu.institution}</h3>
                            <div className="text-sm" style={{ color: selectedColor }}>{edu.degree}</div>
                            <div className="text-xs text-gray-500">{edu.year}</div>
                        </div>
                    ))}
                </section>
            )}

            {/* Skills */}
            {resumeData.skills && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: selectedColor }}>Skills</h2>
                    <div className="text-sm text-gray-800">
                        {resumeData.skills.technical?.length > 0 && <div><strong>Technical:</strong> {resumeData.skills.technical.join(', ')}</div>}
                        {resumeData.skills.soft?.length > 0 && <div><strong>Soft:</strong> {resumeData.skills.soft.join(', ')}</div>}
                        {resumeData.skills.tools?.length > 0 && <div><strong>Tools:</strong> {resumeData.skills.tools.join(', ')}</div>}
                    </div>
                </section>
            )}

        </div>
    );
};

export default ResumePreview;
