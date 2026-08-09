import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Check, X, Search, Filter, ExternalLink, MapPin } from 'lucide-react';

const mockLeads = [
  { id: 1, address: '123 N Main St', city: 'Fort Worth', state: 'TX', zip: '76102', owner: 'John Doe', violations: 'High Weeds (1)', score: 15, confidence: 'HIGH', status: 'Pending', value: '$185,000' },
  { id: 2, address: '456 Elm St', city: 'Fort Worth', state: 'TX', zip: '76102', owner: 'Jane Smith', violations: 'Junk Vehicle (1), Structural (1)', score: 25, confidence: 'MEDIUM', status: 'Pending', value: '$210,000' },
  { id: 3, address: '789 Oak Ave', city: 'Fort Worth', state: 'TX', zip: '76104', owner: 'Acme Corp', violations: 'High Weeds (2)', score: 10, confidence: 'LOW', status: 'Pending', value: '$150,000' },
  { id: 4, address: '321 Pine Ln', city: 'Fort Worth', state: 'TX', zip: '76104', owner: 'Alice Brown', violations: 'Structural (1)', score: 15, confidence: 'HIGH', status: 'Kept', value: '$195,000' },
];

export default function LeadsReview() {
  const { id } = useParams();
  const [leads, setLeads] = useState(mockLeads);
  const [selectedLead, setSelectedLead] = useState<any>(null);

  const handleAction = (leadId: number, newStatus: string) => {
    setLeads(leads.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
  };

  const getScoreColor = (score: number) => {
    if (score >= 15) return 'bg-green-100 text-green-800 border-green-200';
    if (score >= 10) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  const getConfidenceBadge = (confidence: string) => {
    const styles: Record<string, string> = {
      HIGH: 'bg-green-100 text-green-800',
      MEDIUM: 'bg-yellow-100 text-yellow-800',
      LOW: 'bg-red-100 text-red-800',
    };
    return <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${styles[confidence]}`}>{confidence} MATCH</span>;
  };

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500">
      
      {/* Filters Bar */}
      <div className="sticky top-0 z-10 bg-gray-50/95 backdrop-blur pb-4 pt-2 border-b border-gray-200 mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input type="text" placeholder="Search addresses..." className="w-full pl-9 pr-4 py-2 rounded-md border border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm" />
          </div>
          <button className="p-2 rounded-md border border-gray-300 bg-white hover:bg-gray-50 text-gray-600 shadow-sm transition-colors">
            <Filter className="h-4 w-4" />
          </button>
        </div>
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
          {['All', 'Pending', 'Kept', 'Deleted'].map(status => (
            <button key={status} className="px-3 py-1.5 rounded-full text-sm font-medium border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 whitespace-nowrap shadow-sm transition-colors">
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-20">
        {leads.map(lead => (
          <div
            key={lead.id}
            className={`relative flex flex-col bg-white rounded-xl shadow-sm border transition-all duration-300 hover:shadow-md ${
              lead.status === 'Kept' ? 'border-green-400 bg-green-50/30' : 
              lead.status === 'Deleted' ? 'opacity-60 border-gray-200' : 'border-gray-200'
            }`}
          >
            {/* Left colored border strip for score */}
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-xl ${lead.score >= 15 ? 'bg-green-500' : lead.score >= 10 ? 'bg-yellow-500' : 'bg-red-500'}`} />
            
            <div className="p-5 pl-7 flex-1 cursor-pointer" onClick={() => setSelectedLead(lead)}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className={`text-lg font-bold text-gray-900 ${lead.status === 'Deleted' ? 'line-through text-gray-500' : ''}`}>
                    {lead.address}
                  </h3>
                  <p className="text-sm text-gray-500">{lead.city}, {lead.state} {lead.zip}</p>
                </div>
                <div className={`px-2.5 py-1 rounded-md text-xs font-bold border ${getScoreColor(lead.score)}`}>
                  {lead.score} PTS
                </div>
              </div>
              
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Owner:</span>
                  <span className="font-medium text-gray-900 flex items-center gap-2">
                    {lead.owner} {getConfidenceBadge(lead.confidence)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Value:</span>
                  <span className="font-medium text-gray-900">{lead.value}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Violations:</span>
                  <span className="font-medium text-gray-900 line-clamp-1 text-right ml-4">{lead.violations}</span>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-100 p-3 pl-7 bg-gray-50/50 rounded-b-xl flex justify-between items-center">
              <span className={`text-xs font-semibold ${lead.status === 'Pending' ? 'text-gray-500' : lead.status === 'Kept' ? 'text-green-600' : 'text-red-600'}`}>
                {lead.status.toUpperCase()}
              </span>
              <div className="flex gap-2">
                {lead.status !== 'Kept' && (
                  <button onClick={() => handleAction(lead.id, 'Kept')} className="p-2 bg-green-100 text-green-700 hover:bg-green-200 rounded-lg transition-colors">
                    <Check className="h-4 w-4" />
                  </button>
                )}
                {lead.status !== 'Deleted' && (
                  <button onClick={() => handleAction(lead.id, 'Deleted')} className="p-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                )}
                {(lead.status === 'Kept' || lead.status === 'Deleted') && (
                  <button onClick={() => handleAction(lead.id, 'Pending')} className="px-3 py-1.5 text-xs font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300 rounded-lg transition-colors">
                    UNDO
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal / Slide-over (Simulated) */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-gray-100 bg-gray-50">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedLead.address}</h2>
                  <p className="text-gray-500">{selectedLead.city}, {selectedLead.state} {selectedLead.zip}</p>
                </div>
                <button onClick={() => setSelectedLead(null)} className="p-2 text-gray-400 hover:bg-gray-200 hover:text-gray-600 rounded-full transition-colors">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="flex gap-3 mt-4">
                <a href="#" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-50 text-blue-700 hover:bg-blue-100 text-sm font-medium transition-colors">
                  <ExternalLink className="h-4 w-4" /> Zillow
                </a>
                <a href="#" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-green-50 text-green-700 hover:bg-green-100 text-sm font-medium transition-colors">
                  <MapPin className="h-4 w-4" /> Google Maps
                </a>
              </div>
            </div>
            <div className="p-6 overflow-y-auto flex-1 space-y-8">
              {/* Owner Info */}
              <section>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Owner Information</h3>
                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs text-gray-500">Name</span>
                    <span className="font-medium text-gray-900">{selectedLead.owner}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-500">Mailing Match</span>
                    {getConfidenceBadge(selectedLead.confidence)}
                  </div>
                </div>
              </section>
              {/* Property Details */}
              <section>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Property Details</h3>
                <div className="bg-gray-50 rounded-lg p-4 grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs text-gray-500">Market Value</span>
                    <span className="font-medium text-gray-900">{selectedLead.value}</span>
                  </div>
                  <div>
                    <span className="block text-xs text-gray-500">Lead Score</span>
                    <span className="font-medium text-gray-900">{selectedLead.score} Points</span>
                  </div>
                </div>
              </section>
            </div>
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex gap-3">
              <button 
                onClick={() => { handleAction(selectedLead.id, 'Kept'); setSelectedLead(null); }}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-all hover:scale-[1.02] shadow-sm"
              >
                Keep Lead
              </button>
              <button 
                onClick={() => { handleAction(selectedLead.id, 'Deleted'); setSelectedLead(null); }}
                className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 font-semibold py-3 rounded-xl transition-all shadow-sm"
              >
                Delete Lead
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
