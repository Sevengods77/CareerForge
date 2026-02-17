import React from 'react';
import ResumeBuilder from '../components/resume-builder/ResumeBuilder';
import { ResumeProvider } from '../components/resume-builder/context/ResumeContext';

const ResumeBuilderPage = () => {
    return (
        <ResumeProvider>
            <div className="h-full">
                <ResumeBuilder />
            </div>
        </ResumeProvider>
    );
};

export default ResumeBuilderPage;
