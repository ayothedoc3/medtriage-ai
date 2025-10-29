import React from 'react';
import { PatientData } from '../types';
import { VitalsInput } from './VitalsInput';
import { HeartIcon } from './icons/HeartIcon';
import { LungsIcon } from './icons/LungsIcon';
import { BloodPressureIcon } from './icons/BloodPressureIcon';
import { ThermometerIcon } from './icons/ThermometerIcon';
import { OxygenIcon } from './icons/OxygenIcon';
import { UploadIcon } from './icons/UploadIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface TriageFormProps {
  patientData: PatientData;
  setPatientData: React.Dispatch<React.SetStateAction<PatientData>>;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  imageFile: File | null;
  setImageFile: (file: File | null) => void;
  useDetailedAnalysis: boolean;
  setUseDetailedAnalysis: (value: boolean) => void;
}

export const TriageForm: React.FC<TriageFormProps> = ({ patientData, setPatientData, onSubmit, isLoading, imageFile, setImageFile, useDetailedAnalysis, setUseDetailedAnalysis }) => {
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setPatientData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    } else {
      setImageFile(null);
    }
  };

  const inputStyles = "mt-2 block w-full bg-slate-800 border-slate-700 rounded-lg shadow-sm focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm text-slate-100 placeholder-slate-500";

  return (
    <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 p-6 md:p-8 rounded-3xl">
      <h2 className="text-2xl font-bold text-slate-100 mb-6">Patient Transmission</h2>
      <form onSubmit={onSubmit} className="space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="age" className="block text-sm font-medium text-slate-400">Age</label>
            <input type="number" id="age" name="age" value={patientData.age} onChange={handleInputChange} className={inputStyles} placeholder="e.g., 45" required />
          </div>
          <div>
            <label htmlFor="sex" className="block text-sm font-medium text-slate-400">Sex</label>
            <select id="sex" name="sex" value={patientData.sex} onChange={handleInputChange} className={inputStyles} required>
              <option value="">Select Sex</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="symptoms" className="block text-sm font-medium text-slate-400">Chief Complaint / Symptoms</label>
          <textarea id="symptoms" name="symptoms" rows={5} value={patientData.symptoms} onChange={handleInputChange} className={inputStyles} placeholder="e.g., Chest pain, shortness of breath, dizziness for the last 2 hours..." required />
        </div>

        <div>
            <label htmlFor="image-upload" className="block text-sm font-medium text-slate-400">Attach Image (Optional)</label>
            <div className="mt-2 flex items-center gap-4">
                <label className="cursor-pointer bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2 px-4 rounded-lg flex items-center gap-2 transition-colors">
                    <UploadIcon className="w-5 h-5" />
                    <span>{imageFile ? "Change Image" : "Upload Image"}</span>
                    <input id="image-upload" name="image-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageChange} />
                </label>
                {imageFile && (
                    <div className="flex items-center gap-2">
                        <img src={URL.createObjectURL(imageFile)} alt="Preview" className="h-10 w-10 rounded-md object-cover" />
                        <span className="text-sm text-slate-400 truncate max-w-xs">{imageFile.name}</span>
                        <button type="button" onClick={() => setImageFile(null)} className="text-red-500 hover:text-red-400 text-xs">&times;</button>
                    </div>
                )}
            </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-200 mb-4">Vital Signs</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <VitalsInput id="heartRate" label="Heart Rate" unit="bpm" value={patientData.heartRate} onChange={handleInputChange} icon={<HeartIcon className="w-5 h-5" />} placeholder="e.g., 88" />
            <VitalsInput id="respiratoryRate" label="Respiratory Rate" unit="breaths/min" value={patientData.respiratoryRate} onChange={handleInputChange} icon={<LungsIcon className="w-5 h-5" />} placeholder="e.g., 16" />
            <VitalsInput id="temperature" label="Temperature" unit="°C" value={patientData.temperature} onChange={handleInputChange} icon={<ThermometerIcon className="w-5 h-5" />} placeholder="e.g., 37.0" />
            <VitalsInput id="spo2" label="SpO₂" unit="%" value={patientData.spo2} onChange={handleInputChange} icon={<OxygenIcon className="w-5 h-5" />} placeholder="e.g., 98" />
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-400 mb-2">Blood Pressure (mmHg)</label>
              <div className="flex items-center space-x-2">
                <div className="relative flex-1">
                   <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cyan-400"><BloodPressureIcon className="w-5 h-5" /></span>
                  <input type="number" name="bloodPressureSystolic" id="bloodPressureSystolic" placeholder="Systolic" value={patientData.bloodPressureSystolic} onChange={handleInputChange} className="pl-11 w-full bg-slate-800 border-slate-700 rounded-lg shadow-sm focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm text-slate-100 placeholder-slate-500" />
                </div>
                <span className="text-slate-500 text-lg">/</span>
                <div className="relative flex-1">
                  <input type="number" name="bloodPressureDiastolic" id="bloodPressureDiastolic" placeholder="Diastolic" value={patientData.bloodPressureDiastolic} onChange={handleInputChange} className="w-full bg-slate-800 border-slate-700 rounded-lg shadow-sm focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm text-slate-100 placeholder-slate-500" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800">
          <label htmlFor="detailed-analysis" className="flex items-center cursor-pointer">
            <input id="detailed-analysis" type="checkbox" checked={useDetailedAnalysis} onChange={(e) => setUseDetailedAnalysis(e.target.checked)} className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-cyan-500 focus:ring-cyan-500" />
            <SparklesIcon className="w-5 h-5 text-cyan-400 ml-3 mr-2" />
            <span className="text-sm font-medium text-slate-300">Enable Detailed Analysis (for complex cases)</span>
          </label>
        </div>

        <button type="submit" disabled={isLoading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-cyan-600 hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105">
          {isLoading ? (<svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>) : null}
          {isLoading ? 'Analyzing...' : 'Triage Patient'}
        </button>
      </form>
    </div>
  );
};