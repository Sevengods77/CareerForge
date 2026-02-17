import React from 'react';
import { clsx } from 'clsx';

const ResumePreview = ({ data, template, color }) => {
    // Helper to strip protocol from URLs for display
    const displayUrl = (url) => url?.replace(/^https?:\/\//, '').replace(/\/$/, '') || '';

    const renderClassic = () => (
        <div className="font-serif p-[15mm] text-gray-900 bg-white min-h-[297mm]">
            <div className="border-b-2 border-gray-900 pb-4 mb-6">
                <h1 className="text-4xl font-bold uppercase tracking-widest text-center mb-2">{data.personalInfo.fullName}</h1>
                <div className="text-center text-sm space-x-3 text-gray-600">
                    {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
                    {data.personalInfo.phone && <span>• {data.personalInfo.phone}</span>}
                    {data.personalInfo.location && <span>• {data.personalInfo.location}</span>}
                </div>
                <div className="text-center text-sm space-x-3 text-gray-600 mt-1">
                    {data.personalInfo.linkedin && (
                        <a href={data.personalInfo.linkedin} className="hover:underline">{displayUrl(data.personalInfo.linkedin)}</a>
                    )}
                    {data.personalInfo.website && (
                        <>• <a href={data.personalInfo.website} className="hover:underline">{displayUrl(data.personalInfo.website)}</a></>
                    )}
                    {data.personalInfo.github && (
                        <>• <a href={data.personalInfo.github} className="hover:underline">{displayUrl(data.personalInfo.github)}</a></>
                    )}
                </div>
            </div>

            {data.summary && (
                <div className="mb-6">
                    <h3 className="font-bold uppercase tracking-wider mb-2 border-b border-gray-300 pb-1 text-sm">Professional Summary</h3>
                    <p className="text-sm leading-relaxed">{data.summary}</p>
                </div>
            )}

            {data.skills && (Object.keys(data.skills).some(k => data.skills[k]?.length > 0)) && (
                <div className="mb-6">
                    <h3 className="font-bold uppercase tracking-wider mb-2 border-b border-gray-300 pb-1 text-sm">Skills</h3>
                    <div className="grid grid-cols-1 gap-2 text-sm">
                        {data.skills.technical?.length > 0 && (
                            <div className="flex"><span className="font-bold w-32 shrink-0">Technical:</span> <span>{data.skills.technical.join(', ')}</span></div>
                        )}
                        {data.skills.tools?.length > 0 && (
                            <div className="flex"><span className="font-bold w-32 shrink-0">Tools:</span> <span>{data.skills.tools.join(', ')}</span></div>
                        )}
                        {data.skills.soft?.length > 0 && (
                            <div className="flex"><span className="font-bold w-32 shrink-0">Soft Skills:</span> <span>{data.skills.soft.join(', ')}</span></div>
                        )}
                    </div>
                </div>
            )}

            {data.experience?.length > 0 && (
                <div className="mb-6">
                    <h3 className="font-bold uppercase tracking-wider mb-4 border-b border-gray-300 pb-1 text-sm">Experience</h3>
                    <div className="space-y-4">
                        {data.experience.map((exp, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-bold text-lg">{exp.company}</h4>
                                    <span className="text-sm font-medium text-gray-600">{exp.location}</span>
                                </div>
                                <div className="flex justify-between items-baseline mb-2">
                                    <span className="font-bold text-gray-700 italic">{exp.role}</span>
                                    <span className="text-sm text-gray-600">{exp.duration}</span>
                                </div>
                                <div className="text-sm whitespace-pre-line leading-relaxed pl-4 border-l-2 border-gray-100">
                                    {exp.description}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {data.projects?.length > 0 && (
                <div className="mb-6">
                    <h3 className="font-bold uppercase tracking-wider mb-4 border-b border-gray-300 pb-1 text-sm">Projects</h3>
                    <div className="space-y-4">
                        {data.projects.map((proj, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-bold">{proj.name}</h4>
                                        {proj.techStack?.length > 0 && (
                                            <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full text-gray-600">{proj.techStack.join(', ')}</span>
                                        )}
                                    </div>
                                    <div className="text-xs space-x-2">
                                        {proj.liveUrl && <a href={proj.liveUrl} className="text-blue-600 hover:underline">Live Demo</a>}
                                        {proj.githubUrl && <a href={proj.githubUrl} className="text-blue-600 hover:underline">Code</a>}
                                    </div>
                                </div>
                                <p className="text-sm leading-relaxed">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {data.education?.length > 0 && (
                <div className="mb-6">
                    <h3 className="font-bold uppercase tracking-wider mb-4 border-b border-gray-300 pb-1 text-sm">Education</h3>
                    <div className="space-y-2">
                        {data.education.map((edu, i) => (
                            <div key={i} className="flex justify-between items-baseline">
                                <div>
                                    <div className="font-bold">{edu.institution}</div>
                                    <div className="text-sm text-gray-700">{edu.degree}</div>
                                </div>
                                <div className="text-sm font-medium text-gray-600">{edu.year}</div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );

    const renderModern = () => (
        <div className="flex min-h-[297mm] font-sans bg-white text-gray-900">
            {/* Sidebar */}
            <div className="w-[32%] p-8 text-white min-h-full" style={{ backgroundColor: color }}>
                <div className="mb-8">
                    <h1 className="text-3xl font-bold font-heading mb-2 leading-tight">
                        {data.personalInfo.fullName || "Your Name"}
                    </h1>
                    <p className="text-white/80 text-sm font-medium">{data.personalInfo.role}</p>
                </div>

                <div className="space-y-6 text-sm">
                    <section>
                        <h3 className="font-bold uppercase tracking-wider mb-3 text-white/70 border-b border-white/20 pb-1 text-xs">Contact</h3>
                        <div className="space-y-2 text-white/90">
                            <div className="break-all">{data.personalInfo.email}</div>
                            <div>{data.personalInfo.phone}</div>
                            <div>{data.personalInfo.location}</div>
                            {data.personalInfo.linkedin && <div className="break-all text-xs opacity-90"><a href={data.personalInfo.linkedin} className="hover:text-white">{displayUrl(data.personalInfo.linkedin)}</a></div>}
                            {data.personalInfo.github && <div className="break-all text-xs opacity-90"><a href={data.personalInfo.github} className="hover:text-white">{displayUrl(data.personalInfo.github)}</a></div>}
                            {data.personalInfo.website && <div className="break-all text-xs opacity-90"><a href={data.personalInfo.website} className="hover:text-white">{displayUrl(data.personalInfo.website)}</a></div>}
                        </div>
                    </section>

                    <section>
                        <h3 className="font-bold uppercase tracking-wider mb-3 text-white/70 border-b border-white/20 pb-1 text-xs">Skills</h3>
                        {['Technical', 'Soft', 'Tools'].map(category => {
                            const key = category.toLowerCase() === 'soft' ? 'soft' : category.toLowerCase();
                            const skills = data.skills?.[key];
                            if (!skills?.length) return null;
                            return (
                                <div key={key} className="mb-3">
                                    <span className="font-bold text-sm block mb-1 text-white/90">{category}</span>
                                    <div className="flex flex-wrap gap-1">
                                        {skills.map((s, i) => (
                                            <span key={i} className="text-xs px-2 py-1 rounded bg-white/20 text-white">
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            );
                        })}
                    </section>

                    {data.education?.length > 0 && (
                        <section>
                            <h3 className="font-bold uppercase tracking-wider mb-3 text-white/70 border-b border-white/20 pb-1 text-xs">Education</h3>
                            {data.education.map((edu, i) => (
                                <div key={i} className="mb-3">
                                    <div className="font-bold text-white">{edu.institution}</div>
                                    <div className="text-xs text-white/80">{edu.degree}</div>
                                    <div className="text-xs text-white/60">{edu.year}</div>
                                </div>
                            ))}
                        </section>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div className="w-[68%] p-8">
                {data.summary && (
                    <div className="mb-8">
                        <h3 className="font-bold text-gray-900 border-b-2 pb-2 mb-3 uppercase tracking-wider text-sm" style={{ borderColor: color }}>Profile</h3>
                        <p className="text-sm leading-relaxed text-gray-700">{data.summary}</p>
                    </div>
                )}

                {data.experience?.length > 0 && (
                    <div className="mb-8">
                        <h3 className="font-bold text-gray-900 border-b-2 pb-2 mb-4 uppercase tracking-wider text-sm" style={{ borderColor: color }}>Experience</h3>
                        <div className="space-y-6">
                            {data.experience.map((exp, i) => (
                                <div key={i}>
                                    <div className="flex justify-between mb-1">
                                        <h4 className="font-bold text-gray-900">{exp.role}</h4>
                                        <span className="text-sm font-medium text-gray-500">{exp.duration}</span>
                                    </div>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-sm text-gray-700 font-medium" style={{ color: color }}>{exp.company}</span>
                                        <span className="text-xs text-gray-500">{exp.location}</span>
                                    </div>
                                    <div className="text-sm whitespace-pre-line leading-relaxed text-gray-600">
                                        {exp.description}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {data.projects?.length > 0 && (
                    <div className="mb-8">
                        <h3 className="font-bold text-gray-900 border-b-2 pb-2 mb-4 uppercase tracking-wider text-sm" style={{ borderColor: color }}>Projects</h3>
                        <div className="space-y-5">
                            {data.projects.map((proj, i) => (
                                <div key={i}>
                                    <div className="flex justify-between items-center mb-1">
                                        <h4 className="font-bold text-gray-900">{proj.name}</h4>
                                        <div className="text-xs space-x-2">
                                            {proj.liveUrl && <a href={proj.liveUrl} className="hover:underline" style={{ color: color }}>Live Demo</a>}
                                            {proj.githubUrl && <a href={proj.githubUrl} className="hover:underline" style={{ color: color }}>Code</a>}
                                        </div>
                                    </div>
                                    {proj.techStack?.length > 0 && (
                                        <div className="mb-2 flex flex-wrap gap-1">
                                            {proj.techStack.map((tech, t) => (
                                                <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 border border-gray-200">{tech}</span>
                                            ))}
                                        </div>
                                    )}
                                    <p className="text-sm leading-relaxed text-gray-600">{proj.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );

    const renderMinimal = () => (
        <div className="font-mono p-[15mm] text-gray-900 bg-white min-h-[297mm]">
            <header className="mb-8 border-b-4 border-black pb-6">
                <h1 className="text-5xl font-bold mb-4 tracking-tighter">{data.personalInfo.fullName}</h1>
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    {data.personalInfo.role && <span className="font-bold text-black">{data.personalInfo.role}</span>}
                    {data.personalInfo.location && <span>{data.personalInfo.location}</span>}
                    {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
                    {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
                </div>
                <div className="flex gap-4 text-sm mt-2">
                    {data.personalInfo.linkedin && <a href={data.personalInfo.linkedin} className="text-black hover:underline underline-offset-2">LinkedIn</a>}
                    {data.personalInfo.github && <a href={data.personalInfo.github} className="text-black hover:underline underline-offset-2">GitHub</a>}
                    {data.personalInfo.website && <a href={data.personalInfo.website} className="text-black hover:underline underline-offset-2">Portfolio</a>}
                </div>
            </header>

            <div className="grid grid-cols-12 gap-8">
                <div className="col-span-8 space-y-8">
                    {data.summary && (
                        <section>
                            <h3 className="font-bold uppercase text-lg border-b border-black mb-3 pb-1">About</h3>
                            <p className="text-sm leading-relaxed">{data.summary}</p>
                        </section>
                    )}

                    {data.experience?.length > 0 && (
                        <section>
                            <h3 className="font-bold uppercase text-lg border-b border-black mb-4 pb-1">Experience</h3>
                            <div className="space-y-6">
                                {data.experience.map((exp, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h4 className="font-bold text-base">{exp.role}</h4>
                                            <span className="text-sm">{exp.duration}</span>
                                        </div>
                                        <div className="text-sm mb-2">{exp.company} | {exp.location}</div>
                                        <p className="text-sm leading-relaxed whitespace-pre-line text-gray-600">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.projects?.length > 0 && (
                        <section>
                            <h3 className="font-bold uppercase text-lg border-b border-black mb-4 pb-1">Projects</h3>
                            <div className="space-y-4">
                                {data.projects.map((proj, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h4 className="font-bold">{proj.name}</h4>
                                            <div className="text-xs">
                                                {proj.githubUrl && <a href={proj.githubUrl} className="hover:underline">[Code]</a>}
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                <div className="col-span-4 space-y-8">
                    <section>
                        <h3 className="font-bold uppercase text-lg border-b border-black mb-3 pb-1">Skills</h3>
                        <div className="space-y-4 text-sm">
                            {data.skills?.technical?.length > 0 && (
                                <div>
                                    <div className="font-bold mb-1">Technical</div>
                                    <div className="leading-relaxed">{data.skills.technical.join(', ')}</div>
                                </div>
                            )}
                            {data.skills?.tools?.length > 0 && (
                                <div>
                                    <div className="font-bold mb-1">Tools</div>
                                    <div className="leading-relaxed">{data.skills.tools.join(', ')}</div>
                                </div>
                            )}
                        </div>
                    </section>

                    {data.education?.length > 0 && (
                        <section>
                            <h3 className="font-bold uppercase text-lg border-b border-black mb-3 pb-1">Education</h3>
                            <div className="space-y-4">
                                {data.education.map((edu, i) => (
                                    <div key={i} className="text-sm">
                                        <div className="font-bold">{edu.institution}</div>
                                        <div>{edu.degree}</div>
                                        <div className="text-gray-500">{edu.year}</div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );

    switch (template) {
        case 'modern': return renderModern();
        case 'minimal': return renderMinimal();
        case 'classic': return renderClassic();
        default: return renderModern();
    }
};

export default ResumePreview;
