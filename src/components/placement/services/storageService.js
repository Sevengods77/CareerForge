/**
 * Storage Service
 * Handles persistence of analysis entries
 */

import { validateAnalysisEntry, migrateAnalysisEntry } from './schemaValidator';

const STORAGE_KEY = 'placementReadiness_history';

/**
 * Save new analysis
 * @param {Object} data - Analysis data
 * @returns {string} - ID of saved analysis
 */
export function saveAnalysis(data) {
    const history = getHistory();
    const newEntry = {
        ...data,
        id: Date.now().toString(),
        createdAt: new Date().toISOString()
    };

    // Validate before saving
    try {
        const validated = validateAnalysisEntry(newEntry);
        // Add to beginning of array
        history.unshift(validated);
        // Keep only last 50 entries
        const trimmedHistory = history.slice(0, 50);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedHistory));
        return validated.id;
    } catch (error) {
        console.error("Failed to save analysis:", error);
        throw error;
    }
}

/**
 * Get all history entries
 * @returns {Array} - List of analysis entries
 */
export function getHistory() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];

        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];

        // Filter out heavily corrupted entries and try to migrate others
        return parsed
            .filter(entry => entry && typeof entry === 'object')
            .map(entry => {
                try {
                    return migrateAnalysisEntry(entry);
                } catch (e) {
                    return null;
                }
            })
            .filter(entry => entry !== null);
    } catch (error) {
        console.error("Failed to load history:", error);
        return [];
    }
}

/**
 * Get single analysis by ID
 * @param {string} id 
 * @returns {Object|null}
 */
export function getAnalysis(id) {
    const history = getHistory();
    return history.find(entry => entry.id === id) || null;
}

/**
 * Delete analysis by ID
 * @param {string} id 
 */
export function deleteAnalysis(id) {
    const history = getHistory();
    const filtered = history.filter(entry => entry.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

/**
 * Get count of corrupted entries found during last load
 * @returns {number}
 */
export function getCorruptedEntriesCount() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return 0;

        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return 0;

        const validCount = parsed.filter(entry => {
            if (!entry || typeof entry !== 'object') return false;
            try {
                migrateAnalysisEntry(entry);
                return true;
            } catch (e) {
                return false;
            }
        }).length;

        return parsed.length - validCount;
    } catch (error) {
        return 0; // If JSON parse fails, we can't count entries anyway
    }
}
