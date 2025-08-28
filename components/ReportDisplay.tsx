import React, { useState } from 'react';
import { DownloadIcon } from './icons/DownloadIcon';
import { CopyIcon } from './icons/CopyIcon';
import { RestartIcon } from './icons/RestartIcon';

interface ReportDisplayProps {
    report: string;
    onReset: () => void;
}

const ReportDisplay: React.FC<ReportDisplayProps> = ({ report, onReset }) => {
    const [copied, setCopied] = useState(false);

    const handleDownload = () => {
        const blob = new Blob([report], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'build-plan.md';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(report).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="w-full bg-pine-green/40 backdrop-blur-md border-2 border-sea-teal rounded-lg shadow-2xl shadow-glow-teal flex flex-col">
            <div className="flex items-center justify-between p-3 bg-shadow-blue/50 rounded-t-lg border-b-2 border-sea-teal/80">
                <h2 className="text-2xl text-sea-teal font-bold drop-shadow-[0_1px_1px_rgba(0,0,0,0.7)]">Generated Build Plan</h2>
                <div className="flex items-center space-x-2">
                     <button onClick={handleCopy} className="flex items-center space-x-2 px-3 py-2 bg-sea-teal text-white rounded-md hover:bg-sea-teal/80 transform hover:scale-105 transition-all duration-200">
                        <CopyIcon className="w-5 h-5" />
                        <span>{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
                    <button onClick={handleDownload} className="flex items-center space-x-2 px-3 py-2 bg-accent-lime text-shadow-blue rounded-md hover:bg-accent-lime/80 transform hover:scale-105 transition-all duration-200">
                        <DownloadIcon className="w-5 h-5" />
                        <span>Download</span>
                    </button>
                    <button onClick={onReset} className="flex items-center space-x-2 px-3 py-2 bg-spark-orange text-white rounded-md hover:bg-spark-orange/80 transform hover:scale-105 transition-all duration-200">
                        <RestartIcon className="w-5 h-5" />
                        <span>Start Over</span>
                    </button>
                </div>
            </div>
            <div className="p-6 h-[60vh] overflow-y-auto font-mono text-sm text-slate-200 bg-shadow-blue/50 rounded-b-lg whitespace-pre-wrap">
                <pre className="whitespace-pre-wrap">{report}</pre>
            </div>
        </div>
    );
};

export default ReportDisplay;