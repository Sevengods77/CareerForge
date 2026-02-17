import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/common/Card';
import { Target, Code, Brain, Link as LinkIcon, ArrowRight } from 'lucide-react';
import Button from '../../components/common/Button';

export default function Practice() {
    const practiceTopics = [
        {
            title: "Data Structures",
            count: 156,
            icon: <Code className="w-5 h-5 text-violet-600" />,
            color: "bg-violet-50",
            description: "Arrays, LinkedLists, Trees, and Graphs"
        },
        {
            title: "Algorithms",
            count: 243,
            icon: <Target className="w-5 h-5 text-emerald-600" />,
            color: "bg-emerald-50",
            description: "DP, Greedy, Sorting, and Search"
        },
        {
            title: "Core CS",
            count: 89,
            icon: <Brain className="w-5 h-5 text-amber-600" />,
            color: "bg-amber-50",
            description: "OS, DBMS, and Computer Networks"
        }
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900">Practice Arena</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1">Refine your technical skills</p>
                </div>
                <div className="flex gap-2">
                    <span className="px-3 py-1 bg-violet-100 text-violet-700 text-[10px] font-black rounded-lg uppercase tracking-wider">Mocks coming soon</span>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {practiceTopics.map((topic, idx) => (
                    <Card key={idx} className="hover:border-slate-300 transition-all group">
                        <CardContent className="p-6">
                            <div className={`${topic.color} w-12 h-12 rounded-xl flex items-center justify-center mb-6`}>
                                {topic.icon}
                            </div>
                            <h3 className="text-xl font-black text-slate-800 mb-1">{topic.title}</h3>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">{topic.count} Problems</p>
                            <p className="text-sm font-medium text-slate-500 mb-6">{topic.description}</p>
                            <Button variant="outline" className="w-full text-xs font-bold group-hover:bg-slate-900 group-hover:text-white transition-colors">
                                Start Practicing
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="bg-slate-900 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/20 blur-3xl -mr-32 -mt-32 rounded-full" />
                <CardContent className="p-12 relative z-10">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl font-black mb-4">Interview Simulator</h2>
                        <p className="text-slate-400 font-medium mb-8 leading-relaxed">
                            Experience a real-time AI-powered technical interview based on your JD analysis results. Get feedback on your communication, logic, and code quality.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Button variant="secondary" className="px-8 font-bold border-0 h-12">
                                Join Beta Waitlist
                            </Button>
                            <Button variant="ghost" className="text-white hover:bg-white/5 px-8 font-bold h-12 border border-white/10">
                                How it works
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-6">
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <LinkIcon className="w-5 h-5 text-slate-400" /> External Platforms
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {['LeetCode', 'GeeksforGeeks', 'HackerRank', 'InterviewBit'].map((site) => (
                        <a key={site} href="#" className="p-4 bg-white rounded-xl border border-slate-100 hover:border-violet-200 shadow-sm flex items-center justify-between group">
                            <span className="font-bold text-slate-700">{site}</span>
                            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-violet-600 transition-colors" />
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
