import { useState, useEffect, useCallback } from 'react';
import {
    collection,
    query,
    onSnapshot,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    serverTimestamp,
    getDoc,
    orderBy
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { useAuth } from './useAuth';
import toast from 'react-hot-toast';
// import { debounce } from 'lodash'; // Removed unused import
// For now, I'll write a simple debounce since I can't guarantee lodash is installed
const simpleDebounce = (func, wait) => {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
};

export const useResume = (resumeId = null) => {
    const [resumes, setResumes] = useState([]);
    const [currentResume, setCurrentResume] = useState(null);
    const [loading, setLoading] = useState(true);
    const { currentUser } = useAuth();

    // Fetch all resumes for dashboard
    useEffect(() => {
        if (!currentUser) {
            setResumes([]);
            setLoading(false);
            return;
        }

        // Only subscribe to list if we are NOT in editor mode (resumeId is null)
        if (resumeId) return;

        const q = query(
            collection(db, "users", currentUser.uid, "resumes"),
            orderBy("updatedAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setResumes(data);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching resumes:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [currentUser, resumeId]);

    // Fetch specific resume for editor
    useEffect(() => {
        if (!currentUser || !resumeId) return;

        setLoading(true); // Set loading while fetching specific doc
        const fetchResume = async () => {
            try {
                const docRef = doc(db, "users", currentUser.uid, "resumes", resumeId);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setCurrentResume({ id: docSnap.id, ...docSnap.data() });
                } else {
                    toast.error("Resume not found");
                    setCurrentResume(null);
                }
            } catch (error) {
                console.error("Error fetching resume:", error);
                toast.error("Error loading resume");
            } finally {
                setLoading(false);
            }
        };
        fetchResume();
    }, [currentUser, resumeId]);

    const createResume = async (initialData) => {
        try {
            if (!currentUser) return;

            const docRef = await addDoc(collection(db, "users", currentUser.uid, "resumes"), {
                ...initialData,
                title: initialData.personalInfo.fullName ? `${initialData.personalInfo.fullName}'s Resume` : 'Untitled Resume',
                userId: currentUser.uid,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp()
            });

            toast.success("Resume created!");
            return docRef.id;
        } catch (error) {
            console.error("Error creating resume:", error);
            toast.error("Failed to create resume");
            return null;
        }
    };

    // Debounced auto-save for editor
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const updateResumeDebounced = useCallback(
        simpleDebounce(async (id, data) => {
            if (!currentUser || !id) return;
            try {
                await updateDoc(doc(db, "users", currentUser.uid, "resumes", id), {
                    ...data,
                    title: data.personalInfo?.fullName ? `${data.personalInfo.fullName}'s Resume` : 'Untitled Resume',
                    updatedAt: serverTimestamp()
                });
                // Console log instead of toast for auto-save to avoid spam
                console.log("Resume auto-saved");
            } catch (error) {
                console.error("Error updating resume:", error);
                // toast.error("Failed to save changes"); // Optional: only show on critical failure
            }
        }, 1000),
        [currentUser]
    );

    const updateResumeImmediate = async (id, data) => {
        if (!currentUser || !id) return;
        try {
            await updateDoc(doc(db, "users", currentUser.uid, "resumes", id), {
                ...data,
                title: data.personalInfo?.fullName ? `${data.personalInfo.fullName}'s Resume` : 'Untitled Resume',
                updatedAt: serverTimestamp()
            });
            toast.success("Saved");
        } catch (error) {
            console.error("Error updating resume:", error);
            toast.error("Failed to save");
        }
    };

    const deleteResume = async (id) => {
        try {
            await deleteDoc(doc(db, "users", currentUser.uid, "resumes", id));
            toast.success("Resume deleted");
            return true;
        } catch (error) {
            console.error("Error deleting resume:", error);
            toast.error("Failed to delete resume");
            return false;
        }
    };

    return {
        resumes,
        currentResume,
        loading,
        createResume,
        updateResumeDebounced,
        updateResumeImmediate,
        deleteResume,
        setCurrentResume // To update local state immediately while saving in background
    };
};
