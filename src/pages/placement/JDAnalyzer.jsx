import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Briefcase, Building2, Sparkles, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import { extractSkills } from '../../components/placement/services/skillExtractor';
import { generateRoundwiseChecklist, generate7DayPlan, generateInterviewQuestions, calculateBaseScore } from '../../components/placement/services/analysisService';
import { saveAnalysis } from '../../components/placement/services/storageService';
import { generateRoundMapping } from '../../components/placement/services/roundMappingService';
import { generateCompanyIntel } from '../../components/placement/services/companyIntelService';

export default function JDAnalyzer() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        jdText: ''
    });
    const [error, setError] = useState(null);

    const handleAnalyze = async () => {
        if (!formData.jdText.trim()) {
            setError("Please paste a job description to analyze");
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // Simulate AI processing time
            await new Promise(resolve => setTimeout(resolve, 1500));

            // 1. Extract Skills
            const { detectedSkills, totalSkillsFound } = extractSkills(formData.jdText);

            // 2. Generate Company Intel
            const companyIntel = generateCompanyIntel(formData.company, formData.role);

            // 3. Generate Content
            const checklist = generateRoundwiseChecklist(detectedSkills);
            const plan = generate7DayPlan(detectedSkills);
            const questions = generateInterviewQuestions(detectedSkills);
            const roundMapping = generateRoundMapping(companyIntel.size, detectedSkills);

            // 4. Calculate Scores
            const baseScore = calculateBaseScore(formData, { detectedSkills, totalSkillsFound });

            // 5. Save and Navigate
            const analysisData = {
                ...formData,
                extractedSkills: detectedSkills,
                companyIntel,
                checklist,
                plan7Days: plan,
                questions,
                roundMapping,
                baseScore,
                finalScore: baseScore,
                skillConfidenceMap: Object.fromEntries(
                    Object.values(detectedSkills).flat().map(skill => [skill, 'practice'])
                )
            };

            const id = saveAnalysis(analysisData);
            navigate(`/dashboard/placement/results?id=${id}`);
        } catch (err) {
            console.error(err);
            setError("Something went wrong during analysis. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-violet-100 text-violet-600 rounded-xl">
                    <Sparkles className="w-8 h-8" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">JD Analyzer</h1>
                    <p className="text-slate-500">Transform any job description into a personalized preparation roadmap</p>
                </div>
            </div>

            <Card className="border-violet-100 shadow-xl shadow-violet-500/5">
                <CardHeader className="bg-slate-50/50">
                    <CardTitle className="text-slate-700 flex items-center gap-2">
                        <FileText className="w-5 h-5" />
                        Analysis Inputs
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                <Building2 className="w-4 h-4" /> Company Name
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Google, Amazon, Startup X"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                                <Briefcase className="w-4 h-4" /> Target Role
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Frontend Engineer"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Job Description</label>
                        <textarea
                            placeholder="Paste the full job description text here..."
                            className="w-full h-64 px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all resize-none"
                            value={formData.jdText}
                            onChange={(e) => setFormData({ ...formData, jdText: e.target.value })}
                        />
                        <p className="text-xs text-slate-400">Our engine detects skills, tech stack, and difficulty level from the text.</p>
                    </div>

                    {error && (
                        <div className="p-4 bg-red-50 border border-red-100 rounded-lg flex items-center gap-3 text-red-600">
                            <AlertCircle className="w-5 h-5" />
                            <p className="text-sm font-medium">{error}</p>
                        </div>
                    )}

                    <div className="pt-4">
                        <Button
                            variant="primary"
                            className="w-full py-6 text-lg font-bold shadow-lg shadow-violet-500/25"
                            onClick={handleAnalyze}
                            isLoading={loading}
                        >
                            {loading ? "Analyzing Skills & Architecture..." : "Generate Preparation Roadmap"}
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 rounded-xl border border-slate-100 bg-white">
                    <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-2">
                        <span className="text-violet-500">01</span> Skill Extraction
                    </h4>
                    <p className="text-sm text-slate-500">Automatically identifies core CS, languages, and framework requirements.</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-100 bg-white">
                    <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-2">
                        <span className="text-violet-500">02</span> Study Planner
                    </h4>
                    <p className="text-sm text-slate-500">Creates a structured 7-day preparation schedule based on the JD.</p>
                </div>
                <div className="p-4 rounded-xl border border-slate-100 bg-white">
                    <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-2">
                        <span className="text-violet-500">03</span> Interview Predictor
                    </h4>
                    <p className="text-sm text-slate-500">Suggests 10 likely interview questions and round-wise checklist.</p>
                </div>
            </div>

            <div className="flex justify-center pt-4">
                <Button
                    variant="ghost"
                    onClick={() => navigate('/dashboard/placement/history')}
                    className="text-slate-500"
                >
                    View Past Analyses
                </Button>
            </div>
        </div>
    );
}
