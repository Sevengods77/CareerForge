import React, { createContext, useState, useEffect } from 'react';
import {
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    updateProfile,
    signInWithPopup,
    GoogleAuthProvider
} from 'firebase/auth';
import { auth, db } from '../firebase/config';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [userProfile, setUserProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!auth) {
            setLoading(false);
            return;
        }

        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (user) {
                // Fetch user profile from Firestore
                const docRef = doc(db, "users", user.uid);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setUserProfile(docSnap.data());
                } else {
                    // Fallback if doc doesn't exist (shouldn't happen with proper flows)
                    console.warn("User document not found in Firestore");
                }
                setCurrentUser(user);
            } else {
                setCurrentUser(null);
                setUserProfile(null);
            }
            setLoading(false);
        });

        return unsubscribe;
    }, []);

    if (!auth) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-red-50 p-4 text-center">
                <div className="max-w-md rounded-lg bg-white p-8 shadow-xl">
                    <h2 className="mb-2 text-2xl font-bold text-red-600">Configuration Error</h2>
                    <p className="text-slate-600">
                        Firebase configuration is missing or invalid. <br />
                        Please check your <code className="rounded bg-slate-100 px-1 py-0.5 font-mono text-sm">.env</code> file.
                    </p>
                </div>
            </div>
        );
    }

    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const signup = async (name, email, password) => {
        const result = await createUserWithEmailAndPassword(auth, email, password);

        // Create Firestore Document
        await setDoc(doc(db, "users", result.user.uid), {
            name,
            email,
            uid: result.user.uid,
            photoURL: null,
            createdAt: serverTimestamp(),
            plan: 'free',
            stats: {
                jobsApplied: 0,
                resumesCreated: 0,
                placementScore: 0
            }
        });

        await updateProfile(result.user, {
            displayName: name
        });

        return result;
    };

    const logout = () => {
        return signOut(auth);
    };

    const resetPassword = (email) => {
        return sendPasswordResetEmail(auth, email);
    };

    const loginWithGoogle = async () => {
        const provider = new GoogleAuthProvider();
        const result = await signInWithPopup(auth, provider);
        const user = result.user;

        // Check if user exists
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {
            await setDoc(docRef, {
                name: user.displayName,
                email: user.email,
                uid: user.uid,
                photoURL: user.photoURL,
                createdAt: serverTimestamp(),
                plan: 'free',
                stats: {
                    jobsApplied: 0,
                    resumesCreated: 0,
                    placementScore: 0
                }
            });
        }

        return result;
    };

    const updateUserProfile = async (data) => {
        if (!currentUser) return;

        const userRef = doc(db, "users", currentUser.uid);
        await setDoc(userRef, data, { merge: true });

        // Update local state immediately for UI responsiveness
        setUserProfile(prev => ({ ...prev, ...data }));
    };

    const value = {
        currentUser,
        userProfile,
        loading,
        login,
        signup,
        logout,
        resetPassword,
        loginWithGoogle,
        updateUserProfile
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
