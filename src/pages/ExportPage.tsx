import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Download, UploadCloud, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function ExportPage() {
  const { id } = useParams();
  const [stage, setStage] = useState(1);
  const [matchResult, setMatchResult] = useState<{matched: number, failed: number} | null>(null);

  const simulateUpload = () => {
    // Simulate upload and matching process
    setMatchResult({ matched: 45, failed: 2 });
    setStage(3);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Export & Skip-Trace</h1>
        <p className="mt-2 text-sm text-gray-500">Download your review lists, send them for skip-tracing, and upload the results.</p>
      </div>

      <div className="space-y-8">
        
        {/* Stage 1 */}
        <section className={`relative rounded-2xl border p-8 transition-colors ${stage >= 1 ? 'bg-white border-gray-200 shadow-sm' : 'bg-gray-50 border-gray-100 opacity-50'}`}>
          <div className="flex items-start gap-4">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${stage > 1 ? 'bg-green-100' : 'bg-primary/10'}`}>
              {stage > 1 ? <CheckCircle2 className="h-6 w-6 text-green-600" /> : <span className="text-primary font-bold">1</span>}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900">Stage 1: Review Export</h2>
              <p className="mt-1 text-sm text-gray-500">You have 47 kept leads ready for external skip-tracing. Download the CSV containing only the address fields required by your vendor.</p>
              
              <div className="mt-6 p-4 rounded-lg bg-blue-50 border border-blue-100 flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-blue-600 shrink-0" />
                <p className="text-sm text-blue-800">
                  <strong>Important:</strong> Provide this exact file to your vendor. Do not alter the address rows, as they will be used to match the records back in Stage 2.
                </p>
              </div>

              <div className="mt-6">
                <button 
                  onClick={() => setStage(2)}
                  className="inline-flex items-center gap-2 rounded-md bg-white border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Download Review CSV
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Stage 2 */}
        <section className={`relative rounded-2xl border p-8 transition-colors ${stage >= 2 ? 'bg-white border-gray-200 shadow-sm' : 'bg-gray-50 border-gray-100 opacity-50'}`}>
          <div className="flex items-start gap-4">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${stage > 2 ? 'bg-green-100' : stage === 2 ? 'bg-primary/10' : 'bg-gray-200'}`}>
               {stage > 2 ? <CheckCircle2 className="h-6 w-6 text-green-600" /> : <span className={stage === 2 ? "text-primary font-bold" : "text-gray-500 font-bold"}>2</span>}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900">Stage 2: Upload Skip-Traced Data</h2>
              <p className="mt-1 text-sm text-gray-500">Upload the CSV you received back from your vendor. It must contain the original address columns plus 'Name' and 'Phone Number'.</p>
              
              {stage === 2 && (
                <div 
                  onClick={simulateUpload}
                  className="mt-6 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center hover:border-primary transition-colors cursor-pointer group bg-gray-50/50"
                >
                  <UploadCloud className="mx-auto h-12 w-12 text-gray-300 group-hover:text-primary transition-colors" aria-hidden="true" />
                  <span className="mt-4 block text-sm font-semibold text-gray-900">Upload Enriched CSV</span>
                  <span className="mt-2 block text-xs text-gray-500">Drag & drop or click to select</span>
                </div>
              )}

              {matchResult && (
                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-2 text-sm text-green-700 bg-green-50 p-3 rounded-lg border border-green-100">
                    <CheckCircle2 className="h-5 w-5" />
                    <strong>{matchResult.matched} of 47 leads matched successfully.</strong>
                  </div>
                  {matchResult.failed > 0 && (
                     <div className="flex items-center justify-between text-sm text-red-700 bg-red-50 p-3 rounded-lg border border-red-100">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5" />
                        <strong>{matchResult.failed} leads could not be matched.</strong>
                      </div>
                      <button className="text-red-700 underline font-medium hover:text-red-800">Download Failed Rows</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Stage 3 */}
        <section className={`relative rounded-2xl border p-8 transition-colors ${stage >= 3 ? 'bg-white border-primary/30 shadow-sm ring-1 ring-primary/20' : 'bg-gray-50 border-gray-100 opacity-50'}`}>
          <div className="flex items-start gap-4">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${stage >= 3 ? 'bg-primary text-white' : 'bg-gray-200'}`}>
              <span className="font-bold">3</span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-gray-900">Stage 3: Final Campaign List</h2>
              <p className="mt-1 text-sm text-gray-500">Your final, campaign-ready list is prepared. It includes Name, Phone Number, and full formatted address.</p>
              
              <div className="mt-6">
                <button 
                  disabled={stage < 3}
                  className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary/90 transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                >
                  <Download className="h-5 w-5" />
                  Download Final Campaign List
                </button>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
