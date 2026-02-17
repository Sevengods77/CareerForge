import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useResume } from '../hooks/useResume'; // Firestore hook
import ResumeBuilder from '../components/resume-builder/ResumeBuilder';
import { ResumeProvider } from '../components/resume-builder/context/ResumeContext';
import { Loader } from 'lucide-react';

const ResumeEditorPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { currentResume, loading, createResume, updateResumeImmediate } = useResume(id);

    const handleSave = async (data) => {
        if (id === 'new') {
            const newId = await createResume(data);
            if (newId) navigate(`/dashboard/resume/${newId}`, { replace: true });
        } else {
            await updateResumeImmediate(id, data);
        }
    };

    if (loading && id !== 'new') {
        return (
            <div className="flex items-center justify-center h-screen">
                <Loader className="animate-spin text-violet-600" size={40} />
            </div>
        );
    }

    return (
        <ResumeProvider initialData={id === 'new' ? null : currentResume} onSave={handleSave}>
            <div className="h-full">
                <ResumeBuilder />
            </div>
        </ResumeProvider>
    );
};

export default ResumeEditorPage;
