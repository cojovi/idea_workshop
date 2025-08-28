import React from 'react';
import { MicrophoneIcon } from './icons/MicrophoneIcon';

interface IdeaFormProps {
    idea: string;
    setIdea: (idea: string) => void;
    isListening: boolean;
    startListening: () => void;
    stopListening: () => void;
    hasRecognitionSupport: boolean;
    onSubmit: () => void;
    error: string | null;
}

const IdeaForm: React.FC<IdeaFormProps> = ({ idea, setIdea, isListening, startListening, stopListening, hasRecognitionSupport, onSubmit, error }) => {
    return (
        <div className="w-full flex flex-col items-center space-y-12">
            <div className="relative w-full taped-on">
                <textarea
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    placeholder="Enter your idea here... Describe what you want to build. Be as messy or detailed as you like!"
                    className="w-full h-64 p-5 pr-16 bg-yellow-50/95 text-shadow-blue border-2 border-workbench-wood/50 rounded-md focus:ring-4 focus:ring-spark-orange focus:border-spark-orange outline-none transition-all duration-300 resize-none shadow-inner font-mono"
                    style={{ fontSize: '1rem' }}
                />
                {hasRecognitionSupport && (
                    <button
                        onClick={isListening ? stopListening : startListening}
                        className={`absolute top-4 right-4 p-3 rounded-full transition-all duration-300 transform hover:scale-125 ${
                            isListening
                                ? 'bg-sunset-pink text-white animate-pulse-bright shadow-glow-pink'
                                : 'bg-accent-lime text-shadow-blue hover:bg-accent-lime/80 hover:shadow-glow-lime'
                        }`}
                        aria-label={isListening ? 'Stop recording' : 'Start recording'}
                    >
                        <MicrophoneIcon className="w-6 h-6" />
                    </button>
                )}
            </div>
            {error && <p className="text-red-300 bg-red-900/60 p-3 rounded-lg border border-red-500">{error}</p>}
            <button
                onClick={onSubmit}
                disabled={!idea.trim()}
                className="px-12 py-5 bg-gradient-to-br from-accent-lime to-sea-teal text-shadow-blue text-2xl font-bold rounded-lg border-2 border-lamp-glow/50 shadow-lg transform hover:scale-110 hover:shadow-glow-lime transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg"
            >
                Generate Plan!
            </button>
        </div>
    );
};

export default IdeaForm;