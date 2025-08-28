import React, { useState, useCallback } from 'react';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { generateBuildPlan } from './services/geminiService';
import Header from './components/Header';
import IdeaForm from './components/IdeaForm';
import ReportDisplay from './components/ReportDisplay';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
    const [idea, setIdea] = useState('');
    const [report, setReport] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleNewTranscript = useCallback((transcript: string) => {
        setIdea(prevIdea => prevIdea.trim() ? `${prevIdea} ${transcript}` : transcript);
    }, []);

    const { isListening, startListening, stopListening, hasRecognitionSupport } = useSpeechRecognition({
        onResult: handleNewTranscript,
    });
    
    const handleSubmit = async () => {
        if (!idea.trim() || isLoading) return;
        setIsLoading(true);
        setError(null);
        setReport(null);
        try {
            const result = await generateBuildPlan(idea);
            if (result.startsWith('Error:')) {
                setError(result);
                setReport(null);
            } else {
                setReport(result);
            }
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
            setError(`Failed to generate the report. ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleReset = () => {
        setIdea('');
        setReport(null);
        setError(null);
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen text-slate-100 p-4 sm:p-8 flex flex-col items-center antialiased w-full">
            <div className="w-full flex flex-col items-center flex-grow">
                <Header />
                <main className="w-full max-w-4xl mx-auto flex-grow flex flex-col items-center justify-center mt-4">
                    {isLoading ? (
                        <LoadingSpinner />
                    ) : report ? (
                        <ReportDisplay report={report} onReset={handleReset} />
                    ) : (
                        <IdeaForm 
                            idea={idea}
                            setIdea={setIdea}
                            isListening={isListening}
                            startListening={startListening}
                            stopListening={stopListening}
                            hasRecognitionSupport={hasRecognitionSupport}
                            onSubmit={handleSubmit}
                            error={error}
                        />
                    )}
                </main>
            </div>
        </div>
    );
};

export default App;