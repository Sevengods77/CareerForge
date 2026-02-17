export const calculateAtsScore = (data) => {
    let score = 0;
    const improvements = [];

    // Rule 1: Name provided (+10)
    if (data.personalInfo.fullName?.trim()) score += 10;
    else improvements.push("Add your full name (+10)");

    // Rule 2: Email provided (+10)
    if (data.personalInfo.email?.trim()) score += 10;
    else improvements.push("Add a professional email (+10)");

    // Rule 3: Summary > 50 chars (+10)
    if (data.summary?.length > 50) score += 10;
    else improvements.push("Expand summary to >50 characters (+10)");

    // Rule 4: Experience entry exists & has bullets/newlines (+15)
    // Check if any experience has detailed description
    const hasDetailedExp = data.experience?.some(exp => exp.description?.includes('\n') || exp.description?.includes('•') || exp.description?.length > 20);
    if (hasDetailedExp) score += 15;
    else improvements.push("Add detailed status/bullets to experience (+15)");

    // Rule 5: Education entry exists (+10)
    if (data.education?.length > 0) score += 10;
    else improvements.push("Add education details (+10)");

    // Rule 6: Skills count >= 5 (+10)
    const totalSkills = (data.skills?.technical?.length || 0) + (data.skills?.soft?.length || 0) + (data.skills?.tools?.length || 0);
    if (totalSkills >= 5) score += 10;
    else improvements.push(`Add ${5 - totalSkills} more skills (+10)`);

    // Rule 7: Project entry exists (+10)
    if (data.projects?.length > 0) score += 10;
    else improvements.push("Add at least one project (+10)");

    // Rule 8: Phone provided (+5)
    if (data.personalInfo.phone?.trim()) score += 5;
    else improvements.push("Add phone number (+5)");

    // Rule 9: LinkedIn provided (+5)
    if (data.personalInfo.linkedin?.trim()) score += 5;
    else improvements.push("Add LinkedIn profile (+5)");

    // Rule 10: GitHub provided (+5)
    if (data.personalInfo.github?.trim()) score += 5;
    else improvements.push("Add GitHub profile (+5)");

    // Rule 11: Summary contains action verbs (+10)
    const actionVerbs = ['built', 'led', 'designed', 'developed', 'managed', 'created', 'improved', 'optimized', 'engineered', 'implemented'];
    const hasActionVerbs = actionVerbs.some(verb => data.summary?.toLowerCase().includes(verb));
    if (hasActionVerbs) score += 10;
    else improvements.push("Use action verbs (Built, Led, Designed) in summary (+10)");

    return {
        score: Math.min(100, score),
        improvements
    };
};

export const initialResumeState = {
    personalInfo: {
        fullName: '',
        email: '',
        phone: '',
        location: '',
        website: '',
        linkedin: '',
        github: '',
        role: ''
    },
    summary: '',
    education: [],
    experience: [],
    projects: [],
    skills: {
        technical: [],
        soft: [],
        tools: []
    },
    template: 'modern',
    color: 'hsl(168, 60%, 40%)' // Teal default
};
