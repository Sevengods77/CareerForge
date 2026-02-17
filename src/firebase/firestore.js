import { db } from './config';
import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    query,
    where,
    onSnapshot,
    getDocs,
    serverTimestamp
} from 'firebase/firestore';

export const firestoreHelpers = {
    // Add generic helpers if needed here
    serverTimestamp
};
