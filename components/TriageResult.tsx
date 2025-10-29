import React from 'react';
import { TriageResponse } from '../types';
import { TRIAGE_LEVEL_CONFIG } from '../constants';
import { LinkIcon } from './icons/LinkIcon';

interface TriageResultProps {
  result: TriageResponse | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingState: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center h-full">
        <div className="relative w-24 h-24">
            <div className="absolute inset-0 border-2 border-cyan-500/20 rounded-full"></div>
            <div className="absolute inset-0 border-2 border-cyan-500/20 rounded-full animate-ping"></div>
            <div className="absolute inset-3 border-2 border-cyan-500/30 rounded-full animate-pulse"></div>
            <svg xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 m-auto h-10 w-10 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c.252 0 .487.021.721.061a1.22 1.22 0 01.558.932v4.208a2.25 2.25 0 00.659 1.591l3.341 3.341-3.341-3.341a2.25 2.25 0 00-1.591.659H5.592a2.25 2.25 0 01-1.591-.659L2.66 12.04a2.25 2.25 0 01.659-1.591L5 8.5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9a2.25 2.25 0 00-2.25 2.25v2.25m4.5-4.5a2.25 2.25 0 012.25 2.25v2.25a2.25 2.25 0 01-2.25 2.25h-1.5m-3 0a2.25 2.25 0 00-2.25-2.25v-2.25a2.25 2.25 0 002.25-2.25" />
            </svg>
        </div>
        <h3 className="text-xl font-semibold text-slate-200 mt-6">Analyzing Patient Data</h3>
        <p className="text-slate-400 mt-1">AI core is processing the information...</p>
    </div>
);

const InitialState: React.FC = () => (
  <div className="flex flex-col items-center justify-center text-center h-full">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-slate-700 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
    <h3 className="text-xl font-semibold text-slate-300">Awaiting Transmission</h3>
    <p className="text-slate-500 mt-1">Provide patient data for AI-powered triage analysis.</p>
  </div>
);

const ErrorState: React.FC<{ error: string }> = ({ error }) => (
    <div className="flex flex-col items-center justify-center text-center h-full bg-red-900/20 p-6 rounded-lg border border-red-500/30">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h3 className="text-xl font-semibold text-red-400">Analysis Failed</h3>
      <p className="text-red-400 mt-2 max-w-sm">{error}</p>
    </div>
);

export const TriageResult: React.FC<TriageResultProps> = ({ result, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) return <LoadingState />;
    if (error) return <ErrorState error={error} />;
    if (!result) return <InitialState />;

    const config = TRIAGE_LEVEL_CONFIG[result.triageLevel];
    const webSources = result.groundingChunks?.map(chunk => chunk.web).filter(Boolean);

    return (
      <div className="animate-fade-in space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Triage Level</h3>
          <div className={`mt-2 py-4 px-4 rounded-lg border-2 ${config.color} ${config.bgColor}`}>
            <p className={`text-3xl font-bold ${config.textColor}`}>{config.label}</p>
          </div>
        </div>
        
        <div>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">AI Reasoning</h3>
          <p className="mt-2 text-slate-300 bg-slate-800/70 p-4 rounded-lg border border-slate-700">{result.reasoning}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Recommended Next Steps</h3>
          <ul className="mt-2 space-y-3 list-disc list-inside bg-slate-800/70 p-4 rounded-lg border border-slate-700 text-slate-300">
            {result.nextSteps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ul>
        </div>

        {webSources && webSources.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Sources from the Web</h3>
            <div className="mt-2 space-y-2 bg-slate-800/70 p-4 rounded-lg border border-slate-700">
              {webSources.map((source, index) => source && (
                <a key={index} href={source.uri} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 text-cyan-400 hover:text-cyan-300 transition-colors group">
                  <LinkIcon className="w-4 h-4 mt-1 flex-shrink-0 text-slate-500 group-hover:text-cyan-400" />
                  <span className="underline truncate">{source.title}</span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };
  
  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 md:p-8 rounded-3xl h-full">
      <h2 className="text-2xl font-bold text-slate-100 mb-6 border-b border-slate-800 pb-4">Triage Analysis</h2>
      <div className="min-h-[400px] flex flex-col justify-center">
        {renderContent()}
      </div>
      <div className="mt-8 text-xs text-slate-400 bg-slate-800/70 p-4 rounded-lg border-l-4 border-amber-500">
        <p><strong className="font-semibold text-amber-400">Disclaimer:</strong> This is an AI-powered tool for clinical decision support. It is not a substitute for professional medical judgment. All information should be verified by a qualified healthcare provider.</p>
      </div>
    </div>
  );
};