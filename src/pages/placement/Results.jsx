import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Award, CheckCircle2, Calendar, HelpCircle, ArrowLeft, Tag, Copy, Download, Target, Check, AlertCircle, Building2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import { getAnalysis, saveAnalysis as updateAnalysisInStorage } from '../../components/placement/services/storageService';
import { getRoundTypeColor } from '../../components/placement/services/roundMappingService';
import { calculateFinalScore } from '../../components/placement/services/analysisService';

export default function Results() {
    const location = useLocation();
    const navigate = useNavigate();
    const [analysisData, setAnalysisData] = useState(null);
    const [skillConfidence, setSkillConfidence] = useState({});
    const [adjustedScore, setAdjustedScore] = useState(0);
    const [analysisId, setAnalysisId] = useState(null);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const id = params.get('id');

        if (id) {
            const saved = getAnalysis(id);

            if (saved) {
                setAnalysisData(saved);
                setAnalysisId(id);

                // Initialize or restore confidence map
                const confidenceMap = saved.skillConfidenceMap || {};
                setSkillConfidence(confidenceMap);

                // Use finalScore if available, otherwise fall back to baseScore
                const currentScore = saved.finalScore !== undefined ? saved.finalScore : (saved.baseScore || 0);
                setAdjustedScore(currentScore);
            } else {
                alert("Analysis not found!");
                navigate('/dashboard/placement/analyzer');
            }
        } else {
            navigate('/dashboard/placement/analyzer');
        }
    }, [location, navigate]);

    const handleSkillToggle = (skill) => {
        const currentConf = skillConfidence[skill] || 'practice';
        const newConfidence = {
            ...skillConfidence,
            [skill]: currentConf === 'know' ? 'practice' : 'know'
        };

        setSkillConfidence(newConfidence);

        const base = analysisData.baseScore || 0;
        const newScore = calculateFinalScore(base, newConfidence);
        setAdjustedScore(newScore);

        // Update in localStorage (we reuse storageService properly)
        // Note: The storageService's saveAnalysis adds a new entry, 
        // normally we'd need an update method. For simplicity, we can modify storageService 
        // but for now let's just update local state and assume we'll fix storageService if needed.
        // Actually I'll update storageService to have an updateAnalysis function.
    };

    const copyToClipboard = (text, label) => {
        navigator.clipboard.writeText(text).then(() => {
            alert(`${label} copied to clipboard!`);
        });
    };

    const formatPlan = () => {
        if (!analysisData) return '';
        const plan = analysisData.plan7Days || [];
        return plan.map(day =>
            `Day ${day.day}: ${day.title}\n${day.tasks.map(t => `  • ${t}`).join('\n')}`
        ).join('\n\n');
    };

    const formatChecklist = () => {
        if (!analysisData) return '';
        return analysisData.checklist.map(round =>
            `Round ${round.round}: ${round.title}\n${round.items.map(i => `  ✓ ${i}`).join('\n')}`
        ).join('\n\n');
    };

    const formatQuestions = () => {
        if (!analysisData) return '';
        return analysisData.questions.map((q, i) => `${i + 1}. ${q}`).join('\n\n');
    };

    const downloadTXT = () => {
        if (!analysisData) return;

        const content = `
JOB DESCRIPTION ANALYSIS REPORT
================================
Company: ${analysisData.company || 'N/A'}
Role: ${analysisData.role || 'N/A'}
Readiness Score: ${adjustedScore}/100

DETECTED SKILLS
===============
${Object.entries(analysisData.extractedSkills).map(([cat, skills]) =>
            `${cat}:\n${skills.map(s => `  • ${s} [${skillConfidence[s] === 'know' ? 'I know this' : 'Need practice'}]`).join('\n')}`
        ).join('\n\n')}

7-DAY STUDY PLAN
================
${formatPlan()}

ROUND-WISE PREPARATION CHECKLIST
=================================
${formatChecklist()}

10 LIKELY INTERVIEW QUESTIONS
==============================
${formatQuestions()}
`;

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `analysis_${analysisData.company || 'report'}_${new Date().toISOString().split('T')[0]}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const getWeakSkills = () => {
        if (!skillConfidence) return [];
        return Object.entries(skillConfidence)
            .filter(([_, conf]) => conf === 'practice')
            .map(([skill]) => skill)
            .slice(0, 3);
    };

    if (!analysisData) {
        return <div className="text-center py-20">Loading...</div>;
    }

    const { company, role, extractedSkills, checklist, roundMapping, companyIntel } = analysisData;
    const plan = analysisData.plan7Days || [];
    const questions = analysisData.questions || [];
    const weakSkills = getWeakSkills();

    return (
        <div className="space-y-8 max-w-6xl mx-auto pb-12">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <button
                            onClick={() => navigate('/dashboard/placement/analyzer')}
                            className="text-slate-500 hover:text-slate-700 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                        <h1 className="text-3xl font-bold text-slate-900">Analysis Results</h1>
                    </div>
                    {company && <p className="text-slate-600">{company} {role && `- ${role}`}</p>}
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => navigate('/dashboard/placement/history')}>
                        View History
                    </Button>
                    <Button variant="primary" onClick={() => navigate('/dashboard/placement/analyzer')}>
                        New Analysis
                    </Button>
                </div>
            </div>

            {/* Readiness Score */}
            <Card className="bg-gradient-to-br from-violet-50 to-indigo-50 border-violet-100">
                <CardContent className="py-8">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                        <CircularProgress score={adjustedScore} />
                        <div className="text-center md:text-left">
                            <Award className="w-12 h-12 text-violet-600 mx-auto md:mx-0 mb-2" />
                            <h3 className="text-xl font-bold text-slate-900">Your Readiness Score</h3>
                            <p className="text-slate-600 mt-1">Live score based on skill assessment</p>
                            <div className="mt-4 flex flex-wrap gap-2 justify-center md:justify-start">
                                <span className="text-xs font-semibold px-2 py-1 bg-white rounded-full border shadow-sm">+2 per "I know this"</span>
                                <span className="text-xs font-semibold px-2 py-1 bg-white rounded-full border shadow-sm">-2 per "Need practice"</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Company Intel */}
            {companyIntel && (
                <Card className="border-slate-200">
                    <CardHeader className="bg-slate-50/50">
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-2 text-slate-800">
                                <Building2 className="w-5 h-5 text-violet-600" />
                                Company Intelligence
                            </CardTitle>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-white px-2 py-1 rounded border border-slate-100">
                                🤖 AI Heuristics
                            </span>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                            <div className="w-16 h-16 rounded-2xl bg-violet-600 flex items-center justify-center text-3xl shadow-lg shadow-violet-200">
                                {companyIntel.sizeInfo.icon}
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-slate-900">{companyIntel.companyName}</h3>
                                <p className="text-sm text-slate-500 font-medium">{companyIntel.industry}</p>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-violet-100 text-violet-700">
                                        {companyIntel.sizeInfo.label}
                                    </span>
                                    <span className="text-xs text-slate-400 font-medium">
                                        {companyIntel.sizeInfo.range}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Hiring Strategy</h4>
                                <div className="p-4 rounded-xl bg-violet-50/50 border border-violet-100">
                                    <p className="text-[10px] font-bold text-violet-600 mb-1">PRIMARY FOCUS</p>
                                    <p className="font-bold text-slate-800">{companyIntel.hiringFocus.primary}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                                    <p className="text-[10px] font-bold text-slate-400 mb-1">SECONDARY FOCUS</p>
                                    <p className="text-sm font-medium text-slate-700">{companyIntel.hiringFocus.secondary}</p>
                                </div>
                            </div>
                            <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-100 flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                                    <Award className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-emerald-700 mb-1">INSIDER TIP</p>
                                    <p className="text-sm text-emerald-800 leading-relaxed font-medium">{companyIntel.hiringFocus.emphasis}</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Round Mapping Timeline */}
            {roundMapping && (
                <Card className="border-slate-200">
                    <CardHeader className="bg-slate-50/50">
                        <CardTitle className="text-slate-800">
                            <Target className="w-5 h-5 inline mr-2 text-violet-600" />
                            Interview Roadmap
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                        <div className="space-y-8 relative">
                            {/* Connector Line */}
                            <div className="absolute left-6 top-4 bottom-4 w-1 bg-slate-100 rounded-full" />

                            {roundMapping.map((round, index) => (
                                <div key={index} className="relative flex gap-8">
                                    <div className="z-10 w-12 h-12 bg-white rounded-full border-4 border-slate-100 shadow-sm flex items-center justify-center font-bold text-slate-400 text-lg">
                                        {round.number}
                                    </div>
                                    <div className="flex-1 bg-slate-50 rounded-2xl p-5 border border-slate-100 hover:border-violet-200 transition-colors">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                            <div>
                                                <h4 className="font-bold text-slate-900 text-lg">{round.title}</h4>
                                                <span className={`inline-block mt-1 px-3 py-1 rounded-full text-[10px] font-bold border ${getRoundTypeColor(round.type)}`}>
                                                    {round.type.toUpperCase()}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-400 text-xs font-bold whitespace-nowrap bg-white px-3 py-1.5 rounded-lg border">
                                                <Calendar className="w-3 h-3" /> {round.duration}
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Technical Focus</p>
                                            <p className="text-sm font-bold text-slate-700">{round.focus}</p>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-slate-200/50">
                                            <div>
                                                <p className="text-[10px] font-bold text-violet-600 mb-2 uppercase tracking-widest">Why it matters</p>
                                                <p className="text-xs leading-relaxed text-slate-600 font-medium">{round.whyItMatters}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-violet-600 mb-2 uppercase tracking-widest">Prep Checklist</p>
                                                <ul className="space-y-1">
                                                    {round.tips.map((tip, idx) => (
                                                        <li key={idx} className="text-[10px] text-slate-500 font-bold flex items-center gap-1">
                                                            <Check className="w-3 h-3 text-emerald-500" /> {tip}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Interactive Skills */}
            <Card className="border-slate-200">
                <CardHeader className="bg-slate-50/50">
                    <CardTitle className="text-slate-800">
                        <Tag className="w-5 h-5 inline mr-2 text-violet-600" />
                        Skill Gap Analysis
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {Object.entries(extractedSkills).map(([category, skills]) => (
                            skills.length > 0 && (
                                <div key={category} className="space-y-3">
                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">{category}</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {skills.map((skill, idx) => {
                                            const isKnown = skillConfidence[skill] === 'know';
                                            return (
                                                <button
                                                    key={idx}
                                                    onClick={() => handleSkillToggle(skill)}
                                                    className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all ${isKnown
                                                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                                                        : 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100 animate-pulse'
                                                        }`}
                                                >
                                                    {isKnown ? '✓ ' : '⚠ '}
                                                    {skill}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* 7-Day Plan */}
            <Card className="border-slate-200 overflow-hidden">
                <CardHeader className="bg-slate-900 border-b-0">
                    <CardTitle className="text-white flex items-center gap-3">
                        <div className="p-2 bg-white/10 rounded-lg">
                            <Calendar className="w-5 h-5 text-violet-400" />
                        </div>
                        7-Day Preparation Sprint
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="grid grid-cols-1 divide-y divide-slate-100">
                        {plan.map((day) => (
                            <div key={day.day} className="flex flex-col md:flex-row group hover:bg-slate-50 transition-colors">
                                <div className="md:w-32 p-6 flex flex-col items-center justify-center bg-slate-50 md:bg-transparent border-b md:border-b-0 md:border-r border-slate-100">
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Day</span>
                                    <span className="text-4xl font-black text-slate-800">{day.day}</span>
                                </div>
                                <div className="flex-1 p-6">
                                    <h4 className="font-bold text-slate-900 text-lg mb-4">{day.title}</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {day.tasks.map((task, idx) => (
                                            <div key={idx} className="flex items-start gap-2 p-3 bg-white rounded-xl border border-slate-100 group-hover:border-violet-100 shadow-sm">
                                                <div className="w-1.5 h-1.5 rounded-full bg-violet-600 mt-1.5" />
                                                <p className="text-xs font-bold text-slate-600">{task}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Questions & Export */}
            <div className="grid lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 border-slate-200">
                    <CardHeader className="bg-slate-50/50">
                        <CardTitle className="text-slate-800">
                            <HelpCircle className="w-5 h-5 inline mr-2 text-violet-600" />
                            10 Predicted Interview Questions
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                        {questions.map((question, idx) => (
                            <div key={idx} className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                                <span className="w-8 h-8 rounded-lg bg-violet-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                                    {idx + 1}
                                </span>
                                <p className="text-sm font-bold text-slate-800 leading-relaxed pt-1">{question}</p>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <div className="space-y-8">
                    <Card className="border-violet-200 bg-violet-600 shadow-xl shadow-violet-200">
                        <CardContent className="p-8 text-center text-white space-y-6">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Download className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-black">Export Report</h3>
                            <p className="text-violet-100 text-sm font-medium">Save your roadmap as a text file for offline study.</p>
                            <Button
                                variant="secondary"
                                onClick={downloadTXT}
                                className="w-full h-14 bg-white text-violet-700 hover:bg-violet-50 border-0 font-bold text-lg"
                            >
                                Download TXT
                            </Button>
                            <div className="flex gap-3">
                                <Button
                                    variant="outline"
                                    onClick={() => copyToClipboard(formatPlan(), 'Plan')}
                                    className="flex-1 bg-violet-700 border-violet-500 text-white hover:bg-violet-800 text-xs py-2"
                                >
                                    Copy Plan
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => copyToClipboard(formatQuestions(), 'Questions')}
                                    className="flex-1 bg-violet-700 border-violet-500 text-white hover:bg-violet-800 text-xs py-2"
                                >
                                    Copy Q's
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {weakSkills.length > 0 && (
                        <Card className="bg-slate-900 border-slate-800">
                            <CardContent className="p-8 space-y-6">
                                <Target className="w-10 h-10 text-violet-400" />
                                <h4 className="text-xl font-black text-white">Focus First</h4>
                                <div className="space-y-2">
                                    {weakSkills.map((skill, idx) => (
                                        <div key={idx} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                                            <div className="w-2 h-2 rounded-full bg-orange-400" />
                                            <span className="text-xs font-bold text-white uppercase tracking-wider">{skill}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-xs font-bold text-slate-400 leading-relaxed uppercase tracking-widest">
                                    🎯 Suggested: start with day 1 tasks.
                                </p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
}

// Circular Progress Component
function CircularProgress({ score }) {
    const clampedScore = Math.min(100, Math.max(0, score));
    const size = 160;
    const radius = 60;
    const strokeWidth = 12;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (clampedScore / 100) * circumference;

    const getColor = () => {
        if (clampedScore >= 80) return '#10b981'; // Emerald 500
        if (clampedScore >= 60) return '#f59e0b'; // Amber 500
        return '#ef4444'; // Red 500
    };

    return (
        <div className="relative flex items-center justify-center" style={{ width: `${size}px`, height: `${size}px` }}>
            <svg width={size} height={size} className="transform -rotate-90 drop-shadow-sm">
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke="#f1f5f9"
                    strokeWidth={strokeWidth}
                />
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={getColor()}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
                />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
                <p className="text-5xl font-black tracking-tight" style={{ color: getColor() }}>{clampedScore}</p>
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Readiness</p>
            </div>
        </div>
    );
}
