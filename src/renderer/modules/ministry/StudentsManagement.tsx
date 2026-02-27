import React from 'react';
import MOCK_DB, { AGGREGATES } from '../../data/mockDatabase';

export const StudentsManagement: React.FC = () => {
  const total = AGGREGATES.totalStudents;
  const dropout = AGGREGATES.dropoutRate;
  const enrollment = AGGREGATES.enrollmentRate;

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold mb-4">Gestión del Alumnado</h3>
      <p className="text-sm text-slate-600">Registro agregado por centro y distrito con seguimiento de matrícula, promoción y abandono.</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500">Estudiantes Totales</p>
          <p className="text-2xl font-bold text-slate-800">{total.toLocaleString()}</p>
        </div>
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500">Tasa de Abandono</p>
          <p className="text-2xl font-bold text-rose-600">{dropout}%</p>
        </div>
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <p className="text-xs text-slate-500">Tasa de Escolarización</p>
          <p className="text-2xl font-bold text-emerald-600">{enrollment}%</p>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="text-sm font-semibold mb-2">Centros (muestra)</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {MOCK_DB.schools.slice(0, 6).map((s) => (
            <div key={s.id} className="p-2 bg-white rounded border border-slate-100 text-sm">
              <div className="font-medium">{s.name}</div>
              <div className="text-xs text-slate-500">{s.level} • {s.district} • {s.studentsCount} alumnos</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentsManagement;
