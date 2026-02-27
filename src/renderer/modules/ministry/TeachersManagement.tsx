import React from 'react';
import MOCK_DB, { AGGREGATES } from '../../data/mockDatabase';

export const TeachersManagement: React.FC = () => {
  const total = AGGREGATES.totalTeachers;
  const deficit = Math.max(0, Math.round(total * 0.02)); // sample calculation: 2% deficit
  const irregular = Math.max(0, Math.round(total * 0.005));

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold mb-4">Gestión del Profesorado</h3>
      <p className="text-sm text-slate-600">Base de datos nacional de docentes con filtros por especialidad, centro asignado y carga horaria.</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500">Total Docentes</p>
          <p className="text-2xl font-bold text-slate-800">{total.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500">Déficit Detectado</p>
          <p className="text-2xl font-bold text-rose-600">{deficit.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500">Asignaciones Irregulares</p>
          <p className="text-2xl font-bold text-amber-600">{irregular.toLocaleString()}</p>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="text-sm font-semibold mb-2">Muestra de docentes</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {MOCK_DB.teachers.slice(0, 6).map((t) => (
            <div key={t.id} className="p-2 bg-white rounded border border-slate-100 text-sm">
              <div className="font-medium">{t.firstName} {t.lastName}</div>
              <div className="text-xs text-slate-500">{t.specialization} • {t.schoolId}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeachersManagement;
