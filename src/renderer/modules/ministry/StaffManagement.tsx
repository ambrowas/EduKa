import React from 'react';

export const StaffManagement: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold mb-4">Gestión del Personal Administrativo</h3>
      <p className="text-sm text-slate-600">Registro de personal no docente: administrativos, inspectores y técnicos.</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500">Administrativos</p>
          <p className="text-2xl font-bold text-slate-800">1,240</p>
        </div>
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500">Inspectores</p>
          <p className="text-2xl font-bold text-slate-800">84</p>
        </div>
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500">Técnicos</p>
          <p className="text-2xl font-bold text-slate-800">212</p>
        </div>
      </div>
    </div>
  );
};

export default StaffManagement;
