import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, CheckCircle2, ChevronRight, File, Settings2, Play } from 'lucide-react';

const steps = [
  { id: 'Step 1', name: 'Project Info' },
  { id: 'Step 2', name: 'Upload Files' },
  { id: 'Step 3', name: 'Map Columns' },
  { id: 'Step 4', name: 'Scoring Rules' },
  { id: 'Step 5', name: 'Review' },
];

export default function NewProject() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(curr => curr + 1);
    } else {
      // Start processing simulation
      navigate('/dashboard');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(curr => curr - 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Create New Project</h1>
        <p className="mt-2 text-sm text-gray-500">Follow the steps to configure and start processing leads.</p>
      </div>

      {/* Stepper */}
      <nav aria-label="Progress" className="mb-12">
        <ol role="list" className="flex items-center">
          {steps.map((step, stepIdx) => (
            <li key={step.name} className={`relative ${stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''}`}>
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className={`h-0.5 w-full ${stepIdx < currentStep ? 'bg-primary' : 'bg-gray-200'}`} />
              </div>
              <div className={`relative flex h-8 w-8 items-center justify-center rounded-full ${
                  stepIdx < currentStep ? 'bg-primary' : stepIdx === currentStep ? 'bg-white border-2 border-primary' : 'bg-white border-2 border-gray-300'
                }`}
              >
                {stepIdx < currentStep ? (
                  <CheckCircle2 className="h-5 w-5 text-white" aria-hidden="true" />
                ) : (
                  <span className={`text-sm font-medium ${stepIdx === currentStep ? 'text-primary' : 'text-gray-500'}`}>
                    {stepIdx + 1}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>
      </nav>

      {/* Main Content Area */}
      <div className="bg-white shadow-sm border border-gray-100 rounded-xl p-8 min-h-[400px]">
        
        {/* Step 1: Project Info */}
        {currentStep === 0 && (
          <div className="space-y-6 animate-in slide-in-from-right-4">
            <h2 className="text-xl font-semibold text-gray-900">Project Information</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="col-span-2">
                <label className="block text-sm font-medium leading-6 text-gray-900">Project Name</label>
                <div className="mt-2">
                  <input type="text" className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6" placeholder="e.g., Dallas Q3 Push" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium leading-6 text-gray-900">City</label>
                <div className="mt-2">
                  <input type="text" className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6" placeholder="e.g., Dallas" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium leading-6 text-gray-900">State</label>
                <div className="mt-2">
                  <select className="block w-full rounded-md border-0 py-2 px-3 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6">
                    <option>TX</option>
                    <option>FL</option>
                    <option>CA</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Upload Files */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right-4">
            <h2 className="text-xl font-semibold text-gray-900">Upload Raw Data Files</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="col-span-1 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center hover:border-primary transition-colors cursor-pointer group bg-gray-50/50">
                <UploadCloud className="mx-auto h-12 w-12 text-gray-300 group-hover:text-primary transition-colors" aria-hidden="true" />
                <span className="mt-4 block text-sm font-semibold text-gray-900">Upload Violations CSV</span>
                <span className="mt-2 block text-xs text-gray-500">Drag & drop or click to select</span>
              </div>
              <div className="col-span-1 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center hover:border-primary transition-colors cursor-pointer group bg-gray-50/50">
                <UploadCloud className="mx-auto h-12 w-12 text-gray-300 group-hover:text-primary transition-colors" aria-hidden="true" />
                <span className="mt-4 block text-sm font-semibold text-gray-900">Upload Appraisal CSV</span>
                <span className="mt-2 block text-xs text-gray-500">Drag & drop or click to select</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 3 & 4 & 5 Placeholders for brevity */}
        {currentStep > 1 && (
          <div className="flex flex-col items-center justify-center py-12 text-center animate-in zoom-in-95">
            <Settings2 className="h-16 w-16 text-primary mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900">Mapping & Rules</h2>
            <p className="mt-2 text-gray-500 max-w-md">In a full implementation, you would map CSV columns to database fields and set up scoring rules here.</p>
          </div>
        )}

      </div>

      {/* Action Footer */}
      <div className="mt-8 flex justify-between">
        <button
          onClick={handleBack}
          disabled={currentStep === 0}
          className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={handleNext}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 transition-all hover:scale-105"
        >
          {currentStep === steps.length - 1 ? (
            <>
              <Play className="h-4 w-4" /> Start Processing
            </>
          ) : (
            <>
              Next Step <ChevronRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
