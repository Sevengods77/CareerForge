import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Card = ({ children, className }) => {
    return (
        <div className={twMerge("bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden", className)}>
            {children}
        </div>
    );
};

export const CardHeader = ({ children, className }) => {
    return (
        <div className={twMerge("p-4 border-b border-slate-100", className)}>
            {children}
        </div>
    );
};

export const CardTitle = ({ children, className }) => {
    return (
        <h3 className={twMerge("text-lg font-semibold text-slate-900", className)}>
            {children}
        </h3>
    );
};

export const CardContent = ({ children, className }) => {
    return (
        <div className={twMerge("p-4", className)}>
            {children}
        </div>
    );
};
