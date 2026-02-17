import React, { createContext, useState, useContext, useEffect } from 'react';

const ResumeContext = createContext();

export const useResumeContext = () => useContext(ResumeContext);

export const ResumeProvider = ({ children, initialData, onSave }) => {
    // Default Data
    const defaultData = {
        personalInfo: {
            fullName: '',
            email: '',
            phone: '',
            location: '',
            website: '',
            linkedin: '',
            github: ''
        },
        summary: '',
        education: [],
        experience: [],
        projects: [],
        skills: { technical: [], soft: [], tools: [] }
    };

    // 1. Initialize from props (Firestore) OR localStorage
    const [resumeData, setResumeData] = useState(() => {
        if (initialData) return { ...defaultData, ...initialData };

        const saved = localStorage.getItem('resumeBuilderData');
        return saved ? { ...defaultData, ...JSON.parse(saved) } : defaultData;
    });

    const [atsScore, setAtsScore] = useState(0);
    const [suggestions, setSuggestions] = useState([]);
    const [selectedTemplate, setSelectedTemplate] = useState(() => {
        return localStorage.getItem('resumeBuilderTemplate') || 'modern';
    });

    const [selectedColor, setSelectedColor] = useState(() => {
        return localStorage.getItem('resumeBuilderColor') || 'hsl(168, 60%, 40%)';
    });

    const [isSaving, setIsSaving] = useState(false);

    // 2. Autosave to localStorage & Calculate Score
    useEffect(() => {
        localStorage.setItem('resumeBuilderData', JSON.stringify(resumeData));
        calculateScore(resumeData);
    }, [resumeData]);

    useEffect(() => {
        localStorage.setItem('resumeBuilderTemplate', selectedTemplate);
    }, [selectedTemplate]);

    useEffect(() => {
        localStorage.setItem('resumeBuilderColor', selectedColor);
    }, [selectedColor]);

    const calculateScore = (data) => {
        let score = 0;
        const improvements = [];

        // Basic Rules
        if (data.personalInfo.fullName?.trim()) score += 10;
        else improvements.push("Add your full name (+10)");

        if (data.personalInfo.email?.trim()) score += 10;
        else improvements.push("Add a professional email (+10)");

        if (data.summary?.length > 50) score += 10;
        else improvements.push("Expand summary to >50 characters (+10)");

        // Experience
        if (data.experience.length > 0) {
            score += 10;
            const hasDetailedExp = data.experience.some(exp => exp.description?.includes('\n') || exp.description?.length > 20);
            if (hasDetailedExp) score += 15;
            else improvements.push("Add detailed status/bullets to experience (+15)");
        } else {
            improvements.push("Add detailed experience (+25)");
        }

        if (data.education.length > 0) score += 10;
        else improvements.push("Add education details (+10)");

        const totalSkills = (data.skills?.technical?.length || 0) + (data.skills?.soft?.length || 0) + (data.skills?.tools?.length || 0);
        if (totalSkills >= 5) score += 10;
        else improvements.push(`Add ${5 - totalSkills} more skills (+10)`);

        if (data.projects.length > 0) score += 10;
        else improvements.push("Add at least one project (+10)");

        // Contact
        if (data.personalInfo.phone?.trim()) score += 5;
        if (data.personalInfo.linkedin?.trim()) score += 5;
        if (data.personalInfo.github?.trim()) score += 5;

        setAtsScore(Math.min(100, score));
        setSuggestions(improvements);
    };

    const updatePersonalInfo = (field, value) => {
        setResumeData(prev => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, [field]: value }
        }));
    };

    const updateSection = (section, value) => {
        setResumeData(prev => ({ ...prev, [section]: value }));
    };

    const loadSampleData = () => {
        setResumeData({
            personalInfo: {
                fullName: 'Alex Johnson',
                email: 'alex.j@example.com',
                phone: '+1 (555) 123-4567',
                location: 'San Francisco, CA',
                linkedin: 'linkedin.com/in/alexj',
                github: 'github.com/alexj',
                website: 'alexj.dev',
                role: 'Senior Full Stack Developer'
            },
            summary: 'Results-driven Full Stack Developer with 5+ years of experience...',
            experience: [
                {
                    id: 1,
                    company: 'TechFlow Solutions',
                    role: 'Senior Developer',
                    duration: '2021 - Present',
                    location: 'San Francisco, CA',
                    description: '• Led a team of 5 engineers...'
                }
            ],
            projects: [
                {
                    id: 1,
                    name: 'E-Commerce Dashboard',
                    description: 'Built a comprehensive analytics dashboard...',
                    techStack: ['React', 'D3.js', 'Firebase'],
                    liveUrl: 'https://demo-dashboard.com',
                    githubUrl: 'https://github.com/alexj/dashboard'
                }
            ],
            education: [
                {
                    id: 1,
                    institution: 'University of Tech',
                    degree: 'BS Computer Science',
                    year: '2019'
                }
            ],
            skills: {
                technical: ['JavaScript', 'React', 'Node.js'],
                soft: ['Leadership', 'Communication'],
                tools: ['Git', 'Docker']
            }
        });
    };

    const saveResume = async () => {
        if (onSave) {
            setIsSaving(true);
            await onSave({ ...resumeData, template: selectedTemplate, color: selectedColor });
            setIsSaving(false);
        }
    };

    return (
        <ResumeContext.Provider value={{
            resumeData,
            atsScore,
            suggestions,
            selectedTemplate,
            setSelectedTemplate,
            selectedColor,
            setSelectedColor,
            updatePersonalInfo,
            updateSection,
            loadSampleData,
            saveResume,
            isSaving
        }}>
            {children}
        </ResumeContext.Provider>
    );
};
