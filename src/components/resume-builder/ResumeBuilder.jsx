import React, { useState, useRef } from 'react';
import { useResumeContext } from './context/ResumeContext';
import Button from './ui/Button';
import { RotateCcw, Plus, Trash2, Check, ChevronDown, ChevronUp, Sparkles, X, Save, Printer } from 'lucide-react';
import ResumePreview from './ResumePreview';
import { useReactToPrint } from 'react-to-print';

const FormSection = ({ title, children }) => (
    <div className="mb-8 border-b border-gray-100 pb-8 last:border-0" style={{ marginBottom: '2rem', borderBottom: '1px solid #f3f4f6', paddingBottom: '2rem' }}>
        <h3 className="text-lg font-heading font-bold text-gray-900 mb-4" style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', fontFamily: 'serif' }}>{title}</h3>
        {children}
    </div>
);

const TagInput = ({ label, tags = [], onAdd, onRemove, placeholder }) => {
    const [input, setInput] = useState('');
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (input.trim()) {
                onAdd(input.trim());
                setInput('');
            }
        }
    };
    return (
        <div className="mb-4" style={{ marginBottom: '1rem' }}>
            <label className="block text-sm font-medium text-gray-700 mb-2">{label} <span className="text-gray-400 text-xs font-normal">({tags.length})</span></label>
            <div className="flex flex-wrap gap-2 mb-2 p-3 bg-gray-50 rounded-lg border border-gray-200 min-h-[44px]">
                {tags.map((tag, i) => (
                    <span key={i} className="inline-flex items-center bg-white border border-gray-200 rounded-full px-3 py-1 text-sm text-gray-700 shadow-sm">
                        {tag}
                        <button type="button" onClick={() => onRemove(i)} className="ml-2 text-gray-400 hover:text-red-500 transition-colors"><X size={12} /></button>
                    </span>
                ))}
                <input type="text" className="bg-transparent outline-none flex-1 min-w-[120px] text-sm" placeholder={placeholder} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={handleKeyDown} style={{ background: 'transparent', outline: 'none', border: 'none' }} />
            </div>
        </div>
    );
};

const InputGroup = ({ label, value, onChange, placeholder, type = "text", as = "input", guidance = false, formatBullets = false, maxLength }) => {
    const charCount = value ? value.length : 0;
    return (
        <div className="mb-4" style={{ marginBottom: '1rem' }}>
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            {as === "textarea" ? (
                <textarea className="w-full p-3 border border-gray-200 rounded-lg text-sm min-h-[100px]" value={value} onChange={onChange} placeholder={placeholder} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', borderWidth: '1px', borderColor: '#e5e7eb' }} />
            ) : (
                <input type={type} className="w-full p-3 border border-gray-200 rounded-lg text-sm" value={value} onChange={onChange} placeholder={placeholder} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', borderWidth: '1px', borderColor: '#e5e7eb' }} />
            )}
        </div>
    );
};

const ResumeBuilder = () => {
    const {
        resumeData, atsScore, suggestions, selectedTemplate, setSelectedTemplate, selectedColor, setSelectedColor,
        updatePersonalInfo, updateSection, loadSampleData, saveResume, isSaving
    } = useResumeContext();

    const [isSuggestingSkills, setIsSuggestingSkills] = useState(false);
    const componentRef = useRef();

    const handlePrint = useReactToPrint({
        content: () => componentRef.current,
    });

    // ... Helper functions ...
    const addExperience = () => updateSection('experience', [...resumeData.experience, { id: Date.now(), company: '', role: '', duration: '', location: '', description: '' }]);
    const removeExperience = (index) => { const n = [...resumeData.experience]; n.splice(index, 1); updateSection('experience', n); };

    const addProject = () => updateSection('projects', [...resumeData.projects, { id: Date.now(), name: '', description: '', techStack: [], liveUrl: '', githubUrl: '' }]);
    const removeProject = (index) => { const n = [...resumeData.projects]; n.splice(index, 1); updateSection('projects', n); };

    const addEducation = () => updateSection('education', [...resumeData.education, { id: Date.now(), institution: '', degree: '', year: '' }]);
    const removeEducation = (index) => { const n = [...resumeData.education]; n.splice(index, 1); updateSection('education', n); };

    const handleAddSkill = (category, skill) => {
        const currentSkills = resumeData.skills && resumeData.skills[category] ? resumeData.skills[category] : [];
        if (!currentSkills.includes(skill)) {
            updateSection('skills', { ...resumeData.skills, [category]: [...currentSkills, skill] });
        }
    };
    const handleRemoveSkill = (category, index) => {
        const currentSkills = [...resumeData.skills[category]];
        currentSkills.splice(index, 1);
        updateSection('skills', { ...resumeData.skills, [category]: currentSkills });
    };

    return (
        <div className="flex bg-slate-50 min-h-screen">
            {/* Left: Editor Panel */}
            <div className="w-1/2 overflow-y-auto border-r border-gray-100 bg-white" style={{ height: 'calc(100vh - 64px)' }}>
                <div className="p-8 max-w-2xl mx-auto">

                    {/* Header with Save */}
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold font-heading">Editor</h2>
                        <div className="flex gap-2">
                            <Button variant="secondary" onClick={loadSampleData} className="text-sm">
                                <RotateCcw size={14} className="mr-2" /> Load Sample
                            </Button>
                            <Button onClick={saveResume} disabled={isSaving} className="text-sm">
                                {isSaving ? 'Saving...' : <><Save size={14} className="mr-2" /> Save</>}
                            </Button>
                        </div>
                    </div>

                    {/* ATS Score Panel */}
                    <div className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-100 shadow-sm relative overflow-hidden">
                        <div className="flex justify-between items-end mb-2 relative z-10">
                            <div>
                                <h3 className="text-lg font-bold font-heading text-gray-900">ATS Readiness Score</h3>
                                <p className="text-sm text-gray-500">Optimize your resume for applicant tracking systems.</p>
                            </div>
                            <span className={`text-3xl font-bold font-heading ${atsScore >= 80 ? 'text-green-600' : atsScore >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
                                {atsScore}/100
                            </span>
                        </div>
                        <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-4 relative z-10">
                            <div className={`h-full transition-all duration-1000 ease-out ${atsScore >= 80 ? 'bg-green-500' : atsScore >= 50 ? 'bg-amber-400' : 'bg-red-400'}`} style={{ width: `${atsScore}%`, backgroundColor: atsScore >= 80 ? '#22c55e' : atsScore >= 50 ? '#fbbf24' : '#f87171' }} />
                        </div>
                        {suggestions.length > 0 && (
                            <div className="bg-white p-4 rounded-lg border border-gray-200 relative z-10">
                                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Suggestions</p>
                                <ul className="space-y-2">
                                    {suggestions.slice(0, 3).map((s, i) => (
                                        <li key={i} className="text-sm text-gray-700 flex items-start gap-2">
                                            <span className="text-amber-500 mt-0.5">•</span> {s}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Template & Theme Selector */}
                    <div className="mb-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">Template</label>
                                <div className="flex gap-2">
                                    {['modern', 'classic', 'minimal'].map(t => (
                                        <button key={t} onClick={() => setSelectedTemplate(t)} className={`px-4 py-2 border rounded-lg text-sm capitalize ${selectedTemplate === t ? 'bg-indigo-50 border-indigo-400 text-indigo-700 font-bold' : 'border-gray-200 hover:bg-gray-50'}`}>
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">Theme Color</label>
                                <div className="flex items-center gap-3">
                                    <input
                                        type="color"
                                        value={selectedColor}
                                        onChange={(e) => setSelectedColor(e.target.value)}
                                        className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0 overflow-hidden"
                                    />
                                    <input
                                        type="text"
                                        value={selectedColor}
                                        onChange={(e) => setSelectedColor(e.target.value)}
                                        className="w-24 px-2 py-2 border border-gray-200 rounded-lg text-xs font-mono uppercase"
                                        placeholder="#000000"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <FormSection title="Personal Information">
                        <div className="grid grid-cols-2 gap-4">
                            <InputGroup label="Full Name" value={resumeData.personalInfo.fullName} onChange={(e) => updatePersonalInfo('fullName', e.target.value)} placeholder="Jane Doe" />
                            <InputGroup label="Job Title" value={resumeData.personalInfo.role || ''} onChange={(e) => updatePersonalInfo('role', e.target.value)} placeholder="Software Engineer" />
                            <InputGroup label="Email" value={resumeData.personalInfo.email} onChange={(e) => updatePersonalInfo('email', e.target.value)} placeholder="jane@example.com" />
                            <InputGroup label="Phone" value={resumeData.personalInfo.phone} onChange={(e) => updatePersonalInfo('phone', e.target.value)} placeholder="+1 (555) 000-0000" />
                            <InputGroup label="Location" value={resumeData.personalInfo.location} onChange={(e) => updatePersonalInfo('location', e.target.value)} placeholder="New York, NY" />
                            <InputGroup label="LinkedIn" value={resumeData.personalInfo.linkedin} onChange={(e) => updatePersonalInfo('linkedin', e.target.value)} placeholder="linkedin.com/in/jane" />
                            <InputGroup label="GitHub" value={resumeData.personalInfo.github} onChange={(e) => updatePersonalInfo('github', e.target.value)} placeholder="github.com/jane" />
                            <InputGroup label="Website" value={resumeData.personalInfo.website} onChange={(e) => updatePersonalInfo('website', e.target.value)} placeholder="janedoe.com" />
                        </div>
                    </FormSection>

                    {/* ... (Other form sections remain the same) ... */}
                    <FormSection title="Professional Summary">
                        <InputGroup label="Summary" as="textarea" value={resumeData.summary} onChange={(e) => updateSection('summary', e.target.value)} placeholder="Write a compelling summary of your experience..." />
                    </FormSection>

                    <FormSection title="Experience">
                        {resumeData.experience.map((exp, index) => (
                            <div key={exp.id || index} className="mb-6 p-4 border border-gray-200 rounded bg-gray-50 relative group">
                                <button onClick={() => removeExperience(index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Trash2 size={16} />
                                </button>
                                <div className="grid grid-cols-2 gap-4 mb-2">
                                    <InputGroup label="Company" value={exp.company} onChange={(e) => { const newExp = [...resumeData.experience]; newExp[index].company = e.target.value; updateSection('experience', newExp); }} />
                                    <InputGroup label="Role" value={exp.role} onChange={(e) => { const newExp = [...resumeData.experience]; newExp[index].role = e.target.value; updateSection('experience', newExp); }} />
                                </div>
                                <InputGroup label="Description" as="textarea" value={exp.description} onChange={(e) => { const newExp = [...resumeData.experience]; newExp[index].description = e.target.value; updateSection('experience', newExp); }} />
                            </div>
                        ))}
                        <Button variant="secondary" onClick={addExperience} className="w-full justify-center border-dashed">
                            <Plus size={14} className="mr-2" /> Add Experience
                        </Button>
                    </FormSection>

                    <FormSection title="Skills">
                        <TagInput label="Technical Skills" tags={resumeData.skills?.technical || []} onAdd={(tag) => handleAddSkill('technical', tag)} onRemove={(i) => handleRemoveSkill('technical', i)} placeholder="React..." />
                        <TagInput label="Soft Skills" tags={resumeData.skills?.soft || []} onAdd={(tag) => handleAddSkill('soft', tag)} onRemove={(i) => handleRemoveSkill('soft', i)} placeholder="Leadership..." />
                        <TagInput label="Tools" tags={resumeData.skills?.tools || []} onAdd={(tag) => handleAddSkill('tools', tag)} onRemove={(i) => handleRemoveSkill('tools', i)} placeholder="Git..." />
                    </FormSection>

                    <FormSection title="Projects">
                        {resumeData.projects.map((proj, index) => (
                            <div key={proj.id || index} className="mb-6 p-4 border border-gray-200 rounded bg-gray-50 relative group">
                                <button onClick={() => removeProject(index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={16} /></button>
                                <InputGroup label="Name" value={proj.name} onChange={(e) => { const n = [...resumeData.projects]; n[index].name = e.target.value; updateSection('projects', n); }} />
                                <InputGroup label="Description" as="textarea" value={proj.description} onChange={(e) => { const n = [...resumeData.projects]; n[index].description = e.target.value; updateSection('projects', n); }} />
                            </div>
                        ))}
                        <Button variant="secondary" onClick={addProject} className="w-full justify-center border-dashed"><Plus size={14} className="mr-2" /> Add Project</Button>
                    </FormSection>

                    <FormSection title="Education">
                        {resumeData.education.map((edu, index) => (
                            <div key={edu.id || index} className="mb-6 p-4 border border-gray-200 rounded bg-gray-50 relative group">
                                <button onClick={() => removeEducation(index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={16} /></button>
                                <InputGroup label="Institution" value={edu.institution} onChange={(e) => { const n = [...resumeData.education]; n[index].institution = e.target.value; updateSection('education', n); }} />
                                <InputGroup label="Degree" value={edu.degree} onChange={(e) => { const n = [...resumeData.education]; n[index].degree = e.target.value; updateSection('education', n); }} />
                                <InputGroup label="Year" value={edu.year} onChange={(e) => { const n = [...resumeData.education]; n[index].year = e.target.value; updateSection('education', n); }} />
                            </div>
                        ))}
                        <Button variant="secondary" onClick={addEducation} className="w-full justify-center border-dashed"><Plus size={14} className="mr-2" /> Add Education</Button>
                    </FormSection>

                </div>
            </div>

            {/* Right: Preview */}
            <div className="w-1/2 bg-gray-100" style={{ height: 'calc(100vh - 64px)', overflowY: 'auto' }}>
                <div className="bg-white p-4 border-b border-gray-200 flex justify-end">
                    <Button onClick={handlePrint} variant="outline" className="text-sm">
                        <Printer size={16} className="mr-2" /> Print / PDF
                    </Button>
                </div>
                <div className="p-8 flex justify-center">
                    <div ref={componentRef}>
                        <ResumePreview />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;
