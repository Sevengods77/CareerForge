export const generateRoundwiseChecklist = (detectedSkills) => {
    const hasWeb = detectedSkills.web || [];
    const hasData = detectedSkills.data || [];
    const hasCloud = detectedSkills.cloud || [];
    const hasLanguages = detectedSkills.languages || [];
    const hasCoreCS = detectedSkills.coreCS || [];

    return [
        {
            round: 1,
            title: 'Aptitude & Basics',
            items: [
                'Practice quantitative aptitude (numbers, percentages, ratios)',
                'Solve logical reasoning puzzles',
                'Brush up on verbal ability and comprehension',
                'Review basic mathematics and probability',
                'Practice previous years\' aptitude test papers',
                'Time yourself on mock tests (improve speed)'
            ]
        },
        {
            round: 2,
            title: 'DSA & Core CS Fundamentals',
            items: [
                hasCoreCS.length > 0
                    ? 'Master data structures: Arrays, LinkedLists, Trees, Graphs, HashMaps'
                    : 'Learn basic data structures and their operations',
                hasCoreCS.length > 0
                    ? 'Practice algorithmic paradigms: DP, Greedy, Backtracking, Divide & Conquer'
                    : 'Understand sorting and searching algorithms',
                'Revise OOP concepts: Inheritance, Polymorphism, Encapsulation',
                'Study DBMS fundamentals: Normalization, ACID, Joins',
                'Review OS concepts: Processes, Threads, Deadlocks, Memory Management',
                'Understand networking basics: TCP/IP, HTTP, DNS',
                'Solve 50+ coding problems on LeetCode/HackerRank',
                'Focus on time and space complexity analysis'
            ]
        },
        {
            round: 3,
            title: 'Technical Interview (Stack-Specific)',
            items: [
                hasLanguages.length > 0
                    ? `Deep dive into ${hasLanguages.slice(0, 2).join(' and ')}: syntax, best practices, frameworks`
                    : 'Choose a primary language and master its syntax',
                hasWeb.length > 0
                    ? `Study web technologies: ${hasWeb.slice(0, 3).join(', ')}`
                    : 'Learn basics of web development if required',
                hasData.length > 0
                    ? `Practice database queries in ${hasData.slice(0, 2).join(' and ')}`
                    : 'Understand SQL basics and query optimization',
                hasCloud.length > 0
                    ? `Explore ${hasCloud.slice(0, 2).join(' and ')} basics`
                    : 'Familiarize with cloud concepts if relevant',
                'Build 2-3 mini projects showcasing your skills',
                'Prepare to explain your projects in detail',
                'Practice system design basics (scalability, load balancing)',
                'Review your resume and be ready to defend every point'
            ]
        },
        {
            round: 4,
            title: 'Managerial & HR',
            items: [
                'Prepare your "Tell me about yourself" pitch (2-min version)',
                'List your strengths and weaknesses with real examples',
                'Prepare answers for behavioral questions (STAR method)',
                'Research the company: products, culture, recent news',
                'Prepare questions to ask the interviewer',
                'Practice mock HR interviews with peers',
                'Be ready to discuss salary expectations and career goals'
            ]
        }
    ];
};

export const calculateBaseScore = (jdData, skillData) => {
    let score = 35; // Base score

    // +5 per skill category (max 30)
    const categoryCount = Object.keys(skillData.detectedSkills).filter(
        cat => cat !== 'other' && skillData.detectedSkills[cat] && skillData.detectedSkills[cat].length > 0
    ).length;
    score += Math.min(categoryCount * 5, 30);

    // +10 if company provided
    if (jdData.company && jdData.company.trim().length > 0) {
        score += 10;
    }

    // +10 if role provided
    if (jdData.role && jdData.role.trim().length > 0) {
        score += 10;
    }

    // +10 if JD length > 800 chars
    if (jdData.jdText && jdData.jdText.length > 800) {
        score += 10;
    }

    // Cap at 100
    return Math.min(score, 100);
};

// Simple skill extractor to replace the one in service
export const extractSkills = (text) => {
    const textLower = text.toLowerCase();

    // Simple mock skill database
    const skillDB = {
        languages: ['java', 'python', 'c++', 'javascript', 'typescript', 'golang', 'rust', 'c#', 'php', 'ruby'],
        web: ['react', 'angular', 'vue', 'node', 'express', 'html', 'css', 'tailwind', 'bootstrap', 'django', 'flask', 'spring'],
        data: ['sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'pandas', 'numpy', 'pytorch', 'tensorflow', 'spark'],
        cloud: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'git', 'ci/cd'],
        coreCS: ['dsa', 'algorithm', 'system design', 'oop', 'os', 'networking', 'dbms']
    };

    const detected = {
        languages: [],
        web: [],
        data: [],
        cloud: [],
        coreCS: [],
        other: []
    };

    Object.keys(skillDB).forEach(category => {
        skillDB[category].forEach(skill => {
            if (textLower.includes(skill)) {
                detected[category].push(skill);
            }
        });
    });

    return detected;
};
