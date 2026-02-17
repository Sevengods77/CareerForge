import React from 'react';
import { clsx } from 'clsx';

export const InputGroup = ({ label, value, onChange, placeholder, type = "text", as = "input", guidance = false, formatBullets = false, maxLength, className }) => {
    // Bullet Guidance Logic
    const getGuidance = (text) => {
        if (!text || !guidance) return null;

        const issues = [];
        const lowerText = text.toLowerCase();

        // Check for action verbs
        const actionVerbs = ['built', 'developed', 'designed', 'implemented', 'led', 'improved', 'created', 'optimized', 'automated', 'managed', 'orchestrated', 'engineered'];
        const startsWithAction = actionVerbs.some(verb => lowerText.trim().startsWith(verb));

        if (!startsWithAction && text.length > 5) {
            issues.push("Start with a strong action verb (e.g., Built, Developed).");
        }

        // Check for numbers
        const hasNumbers = /\d+|%|\$|k\b/i.test(text);
        if (!hasNumbers && text.length > 20) {
            issues.push("Add measurable impact (numbers, %, $).");
        }

        return issues;
    };

    // Bullet Formatting Logic
    const toggleBullets = () => {
        if (!value) return;
        const lines = value.split('\n').filter(line => line.trim() !== '');
        const hasBullets = lines.every(line => line.trim().startsWith('•') || line.trim().startsWith('-') || line.trim().startsWith('*'));

        let newValue;
        if (hasBullets) {
            newValue = lines.map(line => line.trim().replace(/^[•\-\*]\s*/, '')).join('\n');
        } else {
            newValue = lines.map(line => line.trim().startsWith('•') ? line : `• ${line.trim()}`).join('\n');
        }
        onChange({ target: { value: newValue } });
    };

    const issues = getGuidance(value);
    const hasBullets = value && value.split('\n').some(line => line.trim().startsWith('•'));

    // Character Counter Logic
    const charCount = value ? value.length : 0;
    const isNearLimit = maxLength && charCount > maxLength * 0.9;
    const isOverLimit = maxLength && charCount > maxLength;

    return (
        <div className={clsx("mb-4", className)}>
            <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium text-slate-700">{label}</label>
                <div className="flex items-center gap-2">
                    {maxLength && (
                        <span className={`text-xs ${isOverLimit ? 'text-red-500 font-bold' : isNearLimit ? 'text-amber-500' : 'text-slate-400'}`}>
                            {charCount}/{maxLength}
                        </span>
                    )}
                    {formatBullets && (
                        <button
                            type="button"
                            onClick={toggleBullets}
                            className="text-xs px-2 py-1 rounded border border-slate-300 hover:bg-slate-50 transition-colors text-slate-600 font-medium"
                            title={hasBullets ? "Remove bullet points" : "Add bullet points"}
                        >
                            {hasBullets ? '✓ Bullets' : '+ Bullets'}
                        </button>
                    )}
                </div>
            </div>
            {as === "textarea" ? (
                <textarea
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all text-sm min-h-[100px] ${isOverLimit ? 'border-red-300 ring-red-100' : 'border-slate-200'}`}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                />
            ) : (
                <input
                    type={type}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all text-sm"
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                />
            )}
            {guidance && issues && issues.length > 0 && (
                <div className="mt-2 flex flex-col gap-1">
                    {issues.map((issue, i) => (
                        <span key={i} className="text-xs text-amber-600 flex items-center gap-1 font-medium">
                            <span className="w-1 h-1 rounded-full bg-amber-500 inline-block" /> {issue}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
};
