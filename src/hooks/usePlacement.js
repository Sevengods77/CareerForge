import { useState, useEffect } from 'react';
import {
    collection,
    query,
    onSnapshot,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    serverTimestamp,
    orderBy
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from './useAuth';
import toast from 'react-hot-toast';
import { extractSkills, generateRoundwiseChecklist, calculateBaseScore } from '../utils/placementLogic';

export const usePlacement = () => {
    const [analyses, setAnalyses] = useState([]);
    const [loading, setLoading] = useState(true);
    const { currentUser } = useAuth();

    useEffect(() => {
        if (!currentUser) {
            setAnalyses([]);
            setLoading(false);
            return;
        }

        const q = query(
            collection(db, "users", currentUser.uid, "placement"),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setAnalyses(data);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching placement analyses:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [currentUser]);

    const createAnalysis = async (company, role, jdText) => {
        try {
            if (!currentUser) return;

            const detectedSkills = extractSkills(jdText);
            const rounds = generateRoundwiseChecklist(detectedSkills);
            const baseScore = calculateBaseScore({ company, role, jdText }, { detectedSkills });

            // Initialize checklist state for rounds
            const checklist = {};
            rounds.forEach(round => {
                round.items.forEach(item => {
                    // Use a simple hash or index as key for checklist items
                    const key = item.substring(0, 20).replace(/[^a-zA-Z0-9]/g, '');
                    checklist[key] = false;
                });
            });

            const docRef = await addDoc(collection(db, "users", currentUser.uid, "placement"), {
                company,
                role,
                jdText,
                detectedSkills,
                rounds,
                baseScore,
                checklist, // Stores map of itemKey -> boolean
                progress: 0,
                userId: currentUser.uid,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });

            toast.success("Analysis generated!");
            return docRef.id;
        } catch (error) {
            console.error("Error creating analysis:", error);
            toast.error("Failed to generate analysis");
            return null;
        }
    };

    const updateChecklist = async (analysisId, itemKey, isChecked) => {
        try {
            const analysis = analyses.find(a => a.id === analysisId);
            if (!analysis) return;

            const newChecklist = { ...analysis.checklist, [itemKey]: isChecked };

            // Calculate new progress
            const totalItems = Object.keys(newChecklist).length;
            const checkedItems = Object.values(newChecklist).filter(Boolean).length;
            const progress = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;

            await updateDoc(doc(db, "users", currentUser.uid, "placement", analysisId), {
                checklist: newChecklist,
                progress,
                updatedAt: serverTimestamp()
            });

            return true;
        } catch (error) {
            console.error("Error updating checklist:", error);
            toast.error("Failed to update progress");
            return false;
        }
    };

    const deleteAnalysis = async (id) => {
        try {
            await deleteDoc(doc(db, "users", currentUser.uid, "placement", id));
            toast.success("Analysis deleted");
            return true;
        } catch (error) {
            console.error("Error deleting analysis:", error);
            toast.error("Failed to delete analysis");
            return false;
        }
    };

    return {
        analyses,
        loading,
        createAnalysis,
        updateChecklist,
        deleteAnalysis
    };
};
