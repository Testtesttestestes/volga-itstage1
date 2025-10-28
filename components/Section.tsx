
import React from 'react';

interface SectionProps {
    title: string;
    children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ title, children }) => (
    <div className="mt-6 p-4 bg-gray-800/50 border border-gray-700 rounded-lg">
        <h3 className="text-lg font-semibold text-cyan-400 mb-3">{title}</h3>
        <div className="text-gray-300 text-sm leading-relaxed space-y-2">{children}</div>
    </div>
);
