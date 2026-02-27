import React from 'react';

export const ReportsModule: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold mb-4">Reportes y Análisis</h3>
      <p className="text-sm text-slate-600">Generación de informes mensuales, trimestrales y anuales. Exportación a PDF/Excel y comparación entre distritos.</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500">Último Informe</p>
          <p className="text-sm text-slate-700">Informe trimestral: Matrícula y Promoción (Q4)</p>
        </div>
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500">Exportar</p>
          <div className="mt-2 flex gap-2">
            <button className="px-3 py-2 bg-slate-800 text-white rounded">PDF</button>
            <button className="px-3 py-2 bg-slate-700 text-white rounded">Excel</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsModule;
