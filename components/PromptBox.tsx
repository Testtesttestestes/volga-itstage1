
import React from 'react';
import { SimpleMarkdownRenderer } from './SimpleMarkdownRenderer';

interface PromptBoxProps {
    title: string;
    prompt: string;
    result: string;
    onGenerate: () => void;
    loading: boolean;
}

export const PromptBox: React.FC<PromptBoxProps> = ({ title, prompt, result, onGenerate, loading }) => (
    <div className="p-4 border border-gray-700 rounded-lg bg-gray-800 flex flex-col">
        <h4 className="font-semibold text-blue-400">{title}</h4>
        <pre className="text-xs bg-gray-900 p-3 rounded-md my-2 whitespace-pre-wrap font-mono flex-grow">{prompt}</pre>
        <button 
            onClick={onGenerate} 
            disabled={loading} 
            className="px-3 py-1.5 text-xs bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-200"
        >
            {loading ? 'Генерация...' : 'Сгенерировать'}
        </button>
        {result && (
            <div className="mt-3 pt-3 border-t border-gray-700">
                <h5 className="text-sm font-semibold mb-2 text-gray-400">Результат:</h5>
                <div className="p-3 bg-gray-900 rounded-md">
                    <SimpleMarkdownRenderer content={result} />
                </div>
            </div>
        )}
    </div>
);
