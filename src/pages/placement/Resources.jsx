import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/common/Card';
import { BookOpen, Video, FileText, Download, ExternalLink, Search } from 'lucide-react';
import Button from '../../components/common/Button';

export default function Resources() {
    const resourceCategories = [
        {
            title: "Handbooks & Guides",
            icon: <BookOpen className="w-6 h-6 text-violet-600" />,
            resources: [
                { name: "Crack the Coding Interview Summary", type: "PDF", size: "2.4 MB" },
                { name: "System Design Primer", type: "GitHub", size: "N/A" },
                { name: "JavaScript Modern Patterns", type: "Docs", size: "1.1 MB" }
            ]
        },
        {
            title: "Video Playlists",
            icon: <Video className="w-6 h-6 text-emerald-600" />,
            resources: [
                { name: "DSA Mastery - Striver", type: "YouTube", size: "45 Videos" },
                { name: "System Design Case Studies", type: "YouTube", size: "12 Videos" },
                { name: "React Performance Tuning", type: "Vimeo", size: "3 Videos" }
            ]
        }
    ];

    return (
        <div className="max-w-6xl mx-auto space-y-8 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-slate-900">Learning Library</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1">Curated materials for your journey</p>
                </div>
                <div className="relative w-full md:w-64">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search resources..."
                        className="w-full pl-9 pr-4 py-2 bg-slate-100/50 border-0 rounded-lg text-sm font-medium focus:ring-2 focus:ring-violet-500 outline-none"
                    />
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {resourceCategories.map((category, idx) => (
                    <Card key={idx} className="border-slate-200">
                        <CardHeader className="flex flex-row items-center gap-4 bg-slate-50/50">
                            <div className="p-2 bg-white rounded-lg border border-slate-100 shadow-sm">
                                {category.icon}
                            </div>
                            <CardTitle>{category.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-slate-100">
                                {category.resources.map((res, i) => (
                                    <div key={i} className="p-4 flex items-center justify-between group hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <FileText className="w-5 h-5 text-slate-400" />
                                            <div>
                                                <p className="text-sm font-bold text-slate-800">{res.name}</p>
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{res.type} • {res.size}</p>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                                            {res.type === 'YouTube' ? <ExternalLink className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="bg-emerald-600 text-white shadow-xl shadow-emerald-100">
                <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="space-y-2 text-center md:text-left">
                        <h3 className="text-2xl font-black">Community Contributions</h3>
                        <p className="text-emerald-50 text-sm font-medium">Found a great resource? Share it with the community!</p>
                    </div>
                    <Button className="bg-white text-emerald-700 hover:bg-emerald-50 border-0 font-bold px-8 h-12 shadow-lg shrink-0">
                        Submit Resource
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
