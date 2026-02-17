import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    sendPasswordResetEmail,
    updateProfile,
    signInWithPopup,
    GoogleAuthProvider
} from 'firebase/auth';
import { auth, db } from './config';
import { doc, setDoc, getDoc } from 'firebase/firestore';

const googleProvider = new GoogleAuthProvider();

export const registerUser = async (email, password, name) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(result.user, { displayName: name });

    // Create user document
    await setDoc(doc(db, "users", result.user.uid), {
        name,
        email,
        uid: result.user.uid,
        createdAt: new Date(),
        plan: 'free',
        stats: {
            jobsApplied: 0,
            resumesCreated: 0,
            readinessScore: 0
        }
    });

    return result.user;
};

export const loginUser = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
};

export const logoutUser = () => {
    return signOut(auth);
};

export const loginWithGoogle = async () => {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;

    // Check if user exists, if not create doc
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
        await setDoc(userRef, {
            name: user.displayName,
            email: user.email,
            uid: user.uid,
            photoURL: user.photoURL,
            createdAt: new Date(),
            plan: 'free',
            stats: {
                jobsApplied: 0,
                resumesCreated: 0,
                readinessScore: 0
            }
        });
    }

    return user;
};

export const resetPassword = (email) => {
    return sendPasswordResetEmail(auth, email);
};
