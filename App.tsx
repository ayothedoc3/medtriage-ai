import React, { useState, useCallback, useMemo } from 'react';
import { TriageForm } from './components/TriageForm';
import { TriageResult } from './components/TriageResult';
import { ChatBot } from './components/ChatBot';
import { PatientData, TriageResponse } from './types';
import { analyzePatientData } from './services/geminiService';
import { createChat } from './services/chatService';
import { ChatIcon } from './components/icons/ChatIcon';
import { CloseIcon } from './components/icons/CloseIcon';


const App: React.FC = () => {
  const [patientData, setPatientData] = useState<PatientData>({
    age: '',
    sex: '',
    symptoms: '',
    heartRate: '',
    bloodPressureSystolic: '',
    bloodPressureDiastolic: '',
    respiratoryRate: '',
    temperature: '',
    spo2: '',
  });

  const [triageResult, setTriageResult] = useState<TriageResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [useDetailedAnalysis, setUseDetailedAnalysis] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);

  const chatInstance = useMemo(() => createChat(), []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setTriageResult(null);

    try {
      const result = await analyzePatientData({
        data: patientData,
        imageFile: imageFile,
        useDetailedAnalysis: useDetailedAnalysis
      });
      setTriageResult(result);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [patientData, imageFile, useDetailedAnalysis]);

  return (
    <div className="min-h-screen text-slate-300">
      <header className="bg-transparent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center border-b border-slate-800">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400 mr-3" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
            </svg>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-wide">
            MedTriage <span className="text-cyan-400">AI</span>
          </h1>
        </div>
      </header>
      
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <TriageForm 
            patientData={patientData} 
            setPatientData={setPatientData} 
            onSubmit={handleSubmit} 
            isLoading={isLoading}
            imageFile={imageFile}
            setImageFile={setImageFile}
            useDetailedAnalysis={useDetailedAnalysis}
            setUseDetailedAnalysis={setUseDetailedAnalysis}
          />
          <div className="sticky top-12">
            <TriageResult 
              result={triageResult}
              isLoading={isLoading}
              error={error} 
            />
          </div>
        </div>
      </main>

      {isChatOpen && <ChatBot chatInstance={chatInstance} onClose={() => setIsChatOpen(false)} />}
      
      <button
        onClick={() => setIsChatOpen(prev => !prev)}
        className="fixed bottom-5 right-5 w-14 h-14 bg-cyan-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-cyan-500 transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 z-50"
        aria-label={isChatOpen ? "Close Chat" : "Open Chat"}
        >
        {isChatOpen ? <CloseIcon className="w-7 h-7" /> : <ChatIcon className="w-7 h-7" />}
      </button>

      <footer className="text-center py-8 text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} MedTriage AI. For professional use only.</p>
      </footer>
    </div>
  );
};

export default App;