import React, { useState } from 'react';
import { Icons } from '../components/Icons';
import { INITIAL_REPORTS, MOCK_STUDENTS } from '../constants';
import { OfficialReportCard } from '../components/OfficialReportCard';

export const VerificationPortal = () => {
  const [reportId, setReportId] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'LOADING' | 'VALID' | 'INVALID'>('IDLE');
  const [verifiedData, setVerifiedData] = useState<any>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('LOADING');
    
    // Simulate API call
    setTimeout(() => {
      const foundReport = INITIAL_REPORTS.find(r => r.id === reportId);
      if (foundReport) {
        const student = MOCK_STUDENTS.find(s => s.id === foundReport.studentId);
        setVerifiedData({ report: foundReport, student });
        setStatus('VALID');
      } else {
        setStatus('INVALID');
      }
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto mt-12 animate-in fade-in duration-700">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-4 bg-guinea-red/10 rounded-full mb-4">
             <Icons.Scan className="w-10 h-10 text-guinea-red" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Verificador Oficial de Boletines</h1>
        <p className="text-slate-500 mt-2">Sistema Centralizado del Ministerio de Educación</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        <form onSubmit={handleVerify} className="relative">
            <label className="block text-sm font-medium text-slate-700 mb-2">Código de Verificación (ID del Boletín)</label>
            <div className="flex gap-2">
                <div className="relative flex-1">
                    <Icons.Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                        type="text" 
                        value={reportId}
                        onChange={(e) => setReportId(e.target.value)}
                        placeholder="Ej. REP-2024-GQ-001"
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-guinea-green focus:border-transparent outline-none transition"
                    />
                </div>
                <button 
                    type="submit"
                    disabled={status === 'LOADING' || !reportId}
                    className="px-6 py-3 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 disabled:opacity-50 transition shadow-lg"
                >
                    {status === 'LOADING' ? 'Verificando...' : 'Verificar'}
                </button>
            </div>
        </form>

        {status === 'INVALID' && (
            <div className="mt-6 p-4 bg-red-50 border border-red-100 rounded-lg flex items-start gap-3 text-red-700 animate-in shake">
                <Icons.X className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                    <h4 className="font-bold">Documento No Encontrado o Inválido</h4>
                    <p className="text-sm mt-1">El código ingresado no corresponde a ningún boletín oficial emitido por el Ministerio. Este documento podría ser falso.</p>
                </div>
            </div>
        )}

        {status === 'VALID' && verifiedData && (
            <div className="mt-8 animate-in slide-in-from-bottom-4">
                <div className="bg-green-50 border border-green-100 p-4 rounded-lg flex items-center gap-3 text-green-800 mb-6">
                    <Icons.Check className="w-6 h-6" />
                    <div>
                        <h4 className="font-bold">Documento Auténtico</h4>
                        <p className="text-xs">Firmado digitalmente el {verifiedData.report.issueDate}</p>
                    </div>
                </div>

                <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 text-xs font-bold text-gray-500 uppercase">
                        Vista Digital del Registro
                    </div>
                    {/* Render a scaled down version of the report card for verification */}
                    <div className="bg-white p-4 overflow-x-auto">
                         <div className="transform scale-75 origin-top-left w-[210mm]">
                            <OfficialReportCard report={verifiedData.report} student={verifiedData.student} isPreview={true} />
                         </div>
                    </div>
                </div>
            </div>
        )}
      </div>
      
      <p className="text-center text-xs text-slate-400 mt-8">
        © 2024 República de Guinea Ecuatorial. Ministerio de Educación, Ciencia y Deportes.
      </p>
    </div>
  );
};