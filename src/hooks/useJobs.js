import { useState, useEffect } from 'react';
import {
    collection,
    query,
    where,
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

export const useJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const { currentUser } = useAuth();

    useEffect(() => {
        if (!currentUser) {
            setJobs([]);
            setLoading(false);
            return;
        }

        const q = query(
            collection(db, "users", currentUser.uid, "jobs"),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const jobsData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                // Convert timestamps to Date objects if needed, or keep as strings/numbers
                dateApplied: doc.data().dateApplied?.toDate?.() || new Date(doc.data().dateApplied),
            }));
            setJobs(jobsData);
            setLoading(false);
        }, (error) => {
            console.error("Error fetching jobs:", error);
            toast.error("Failed to load jobs");
            setLoading(false);
        });

        return () => unsubscribe();
    }, [currentUser]);

    const addJob = async (jobData) => {
        try {
            if (!currentUser) return;

            await addDoc(collection(db, "users", currentUser.uid, "jobs"), {
                ...jobData,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
                userId: currentUser.uid
            });

            toast.success("Job added successfully!");
            return true;
        } catch (error) {
            console.error("Error adding job:", error);
            toast.error("Failed to add job");
            return false;
        }
    };

    const updateJob = async (id, updates) => {
        try {
            if (!currentUser) return;

            const jobRef = doc(db, "users", currentUser.uid, "jobs", id);
            await updateDoc(jobRef, {
                ...updates,
                updatedAt: serverTimestamp()
            });

            toast.success("Job updated successfully");
            return true;
        } catch (error) {
            console.error("Error updating job:", error);
            toast.error("Failed to update job");
            return false;
        }
    };

    const deleteJob = async (id) => {
        try {
            if (!currentUser) return;

            await deleteDoc(doc(db, "users", currentUser.uid, "jobs", id));
            toast.success("Job deleted");
            return true;
        } catch (error) {
            console.error("Error deleting job:", error);
            toast.error("Failed to delete job");
            return false;
        }
    };

    return {
        jobs,
        loading,
        addJob,
        updateJob,
        deleteJob
    };
};
