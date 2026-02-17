import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Briefcase,
    GraduationCap,
    FileText,
    CheckCircle,
    ArrowRight,
    Target,
    BarChart,
    Users
} from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Button from '../components/common/Button';

export default function LandingPage() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    const features = [
        {
            icon: Briefcase,
            title: "Job Application Tracker",
            description: "Never lose track of an opportunity again. Organize applications, set reminders, and track interview stages with a visual Kanban board.",
            color: "bg-blue-100 text-blue-600"
        },
        {
            icon: GraduationCap,
            title: "Placement Readiness",
            description: "Sharpen your skills with curated resources, mock tests, and progress tracking designed to get you hired faster.",
            color: "bg-emerald-100 text-emerald-600"
        },
        {
            icon: FileText,
            title: "AI Resume Builder",
            description: "Build ATS-optimized resumes in minutes with AI-powered suggestions tailored to specific job descriptions.",
            color: "bg-violet-100 text-violet-600"
        }
    ];

    const steps = [
        { title: "Sign Up", desc: "Create your free account in seconds" },
        { title: "Complete Profile", desc: "Add your skills and education" },
        { title: "Launch Career", desc: "Track jobs and build resumes" }
    ];

    return (
        <div className="min-h-screen flex flex-col bg-slate-50">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-navy-900 via-navy-800 to-violet-900 text-white overflow-hidden relative">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-block px-4 py-1.5 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-200 font-medium text-sm mb-6">
                            🚀 Launching the future of career management
                        </div>
                        <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                            Your Complete <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-emerald-400">Career Launch</span> Platform
                        </h1>
                        <p className="text-lg text-slate-300 mb-8 max-w-xl">
                            Track jobs, build your resume with AI, and prepare for placements — all in one unified dashboard designed for success.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/signup">
                                <Button size="lg" className="w-full sm:w-auto bg-violet-600 hover:bg-violet-500 text-white border-none">
                                    Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                            <a href="#features">
                                <Button size="lg" variant="outline" className="w-full sm:w-auto border-slate-500 text-white hover:bg-white/10 hover:text-white hover:border-white">
                                    See How It Works
                                </Button>
                            </a>
                        </div>
                    </motion.div>

                    {/* Animated Mockup/Visual */}
                    <motion.div
                        initial={{ opacity: 0, y: 50, rotate: 3 }}
                        animate={{ opacity: 1, y: 0, rotate: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="relative bg-navy-800 rounded-xl border border-navy-700 shadow-2xl p-4 rotate-2 hover:rotate-0 transition-transform duration-500">
                            <div className="flex items-center gap-2 mb-4 border-b border-navy-700 pb-3">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <div className="space-y-4">
                                <div className="flex gap-4">
                                    <div className="w-1/4 h-32 bg-navy-700 rounded-lg animate-pulse"></div>
                                    <div className="w-1/4 h-32 bg-navy-700 rounded-lg animate-pulse delay-75"></div>
                                    <div className="w-1/4 h-32 bg-navy-700 rounded-lg animate-pulse delay-150"></div>
                                    <div className="w-1/4 h-32 bg-navy-700 rounded-lg animate-pulse delay-200"></div>
                                </div>
                                <div className="h-64 bg-navy-900 rounded-lg border border-navy-700 p-4">
                                    <div className="h-8 max-w-xs bg-navy-700 rounded mb-4"></div>
                                    <div className="space-y-2">
                                        <div className="h-4 bg-navy-800 rounded w-full"></div>
                                        <div className="h-4 bg-navy-800 rounded w-5/6"></div>
                                        <div className="h-4 bg-navy-800 rounded w-4/6"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Badge */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute -top-6 -right-6 bg-white text-navy-900 p-4 rounded-lg shadow-xl border border-slate-200"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="bg-emerald-100 p-2 rounded-full">
                                        <CheckCircle className="text-emerald-600 h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-semibold uppercase">Status Update</p>
                                        <p className="font-bold">Offer Received! 🎉</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-10 bg-white border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { label: "Jobs Tracked", value: "10,000+" },
                            { label: "Resumes Built", value: "5,000+" },
                            { label: "Active Users", value: "2,500+" },
                            { label: "Interview Success", value: "95%" }
                        ].map((stat, i) => (
                            <div key={i}>
                                <p className="text-3xl md:text-4xl font-bold text-navy-900 mb-1">{stat.value}</p>
                                <p className="text-slate-500 text-sm font-medium uppercase tracking-wide">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-base text-violet-600 font-semibold tracking-wide uppercase">All-in-One Solution</h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                            Everything you need to land your dream job
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
                            Stop juggling spreadsheets, documents, and multiple websites.
                            CareerForge brings your entire job search into one cohesive workflow.
                        </p>
                    </div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="grid md:grid-cols-3 gap-8"
                    >
                        {features.map((feature, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100"
                            >
                                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${feature.color}`}>
                                    <feature.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-navy-900 mb-3">{feature.title}</h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-extrabold text-navy-900">How It Works</h2>
                        <p className="mt-4 text-lg text-slate-500">From setup to success in three simple steps</p>
                    </div>

                    <div className="relative">
                        {/* Connector Line */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>

                        <div className="grid md:grid-cols-3 gap-8 relative z-10">
                            {steps.map((step, idx) => (
                                <div key={idx} className="bg-white p-6 text-center">
                                    <div className="w-16 h-16 mx-auto bg-navy-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 border-4 border-white shadow-lg">
                                        {idx + 1}
                                    </div>
                                    <h3 className="text-xl font-bold text-navy-900 mb-2">{step.title}</h3>
                                    <p className="text-slate-500">{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-extrabold text-navy-900">Simple, Transparent Pricing</h2>
                        <p className="mt-4 text-lg text-slate-500">Choose the plan that fits your career goals</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Free Plan */}
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:border-violet-200 transition-colors">
                            <h3 className="text-2xl font-bold text-navy-900">Free Starter</h3>
                            <p className="text-slate-500 mt-2">Perfect for getting organized</p>
                            <div className="mt-6 mb-8">
                                <span className="text-4xl font-bold text-navy-900">$0</span>
                                <span className="text-slate-500">/month</span>
                            </div>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center text-slate-700">
                                    <CheckCircle className="w-5 h-5 text-emerald-500 mr-3" />
                                    Access to all 3 tools
                                </li>
                                <li className="flex items-center text-slate-700">
                                    <CheckCircle className="w-5 h-5 text-emerald-500 mr-3" />
                                    Build 1 Resume
                                </li>
                                <li className="flex items-center text-slate-700">
                                    <CheckCircle className="w-5 h-5 text-emerald-500 mr-3" />
                                    Track up to 20 jobs
                                </li>
                            </ul>
                            <Link to="/signup">
                                <Button variant="outline" className="w-full">Get Started</Button>
                            </Link>
                        </div>

                        {/* Pro Plan */}
                        <div className="bg-navy-900 rounded-2xl shadow-xl p-8 transform scale-105 border border-navy-700 relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-violet-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                MOST POPULAR
                            </div>
                            <h3 className="text-2xl font-bold text-white">Pro Career</h3>
                            <p className="text-slate-400 mt-2">For serious job seekers</p>
                            <div className="mt-6 mb-8">
                                <span className="text-4xl font-bold text-white">$9</span>
                                <span className="text-slate-400">/month</span>
                            </div>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center text-slate-300">
                                    <CheckCircle className="w-5 h-5 text-violet-400 mr-3" />
                                    Unlimited Resumes
                                </li>
                                <li className="flex items-center text-slate-300">
                                    <CheckCircle className="w-5 h-5 text-violet-400 mr-3" />
                                    Unlimited Job Tracking
                                </li>
                                <li className="flex items-center text-slate-300">
                                    <CheckCircle className="w-5 h-5 text-violet-400 mr-3" />
                                    AI Resume Suggestions
                                </li>
                                <li className="flex items-center text-slate-300">
                                    <CheckCircle className="w-5 h-5 text-violet-400 mr-3" />
                                    Priority Support
                                </li>
                            </ul>
                            <Link to="/signup">
                                <Button className="w-full bg-violet-600 hover:bg-violet-500 border-none">Upgrade to Pro</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-navy-900 text-slate-300 py-12 border-t border-navy-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="col-span-1 md:col-span-1">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="bg-violet-600 p-1 rounded-lg">
                                    <span className="text-white font-bold text-lg">CF</span>
                                </div>
                                <span className="font-bold text-xl text-white">CareerForge</span>
                            </div>
                            <p className="text-sm text-slate-400">
                                Helping you build, prepare, and launch your dream career.
                            </p>
                        </div>

                        {[
                            { title: "Product", links: ["Features", "Pricing", "Testimonials"] },
                            { title: "Resources", links: ["Blog", "Guides", "Help Center"] },
                            { title: "Company", links: ["About", "Careers", "Legal"] },
                        ].map((col, idx) => (
                            <div key={idx}>
                                <h4 className="font-bold text-white mb-4">{col.title}</h4>
                                <ul className="space-y-2 text-sm">
                                    {col.links.map((link) => (
                                        <li key={link}><a href="#" className="hover:text-violet-400 transition-colors">{link}</a></li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-navy-800 mt-12 pt-8 text-center text-sm text-slate-500">
                        © {new Date().getFullYear()} CareerForge. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
