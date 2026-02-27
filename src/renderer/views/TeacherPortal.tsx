import { useState } from 'react';
import { MOCK_STUDENTS, MOCK_SUBJECTS, INITIAL_REPORTS } from '../constants';
import { Icons } from '../components/Icons';
import { ReportCard, GradeStatus } from '../types';
import { OfficialReportCard } from '../components/OfficialReportCard';

export const TeacherPortal = () => {
    const [selectedStudentId, setSelectedStudentId] = useState<string>(MOCK_STUDENTS[0].id);
    const [report, setReport] = useState<ReportCard>(INITIAL_REPORTS[0]);
    const [isEditing, setIsEditing] = useState(false);
    const [showPreview, setShowPreview] = useState(false);

    // Helper to update grade locally
    const handleGradeChange = (subjectId: string, value: string) => {
        const numVal = Math.min(10, Math.max(0, parseFloat(value) || 0));
        const newGrades = report.grades.map(g =>
            g.subjectId === subjectId ? { ...g, score: numVal } : g
        );
        setReport({ ...report, grades: newGrades });
    };

    const handleStatusChange = (status: GradeStatus) => {
        setReport({
            ...report,
            status: status,
            teacherSignature: status === GradeStatus.LOCKED ? `SIG-${Math.random().toString(36).substr(2, 9)}` : undefined
        });
        setIsEditing(false);
    };

    const currentStudent = MOCK_STUDENTS.find(s => s.id === selectedStudentId);

    if (showPreview && currentStudent) {
        return (
            <div className="flex flex-col items-center animate-in fade-in zoom-in-95 duration-300">
                <div className="w-full max-w-4xl flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                        <Icons.Print className="w-6 h-6 text-slate-600" />
                        Vista Previa de Impresión
                    </h2>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setShowPreview(false)}
                            className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
                        >
                            Volver a Edición
                        </button>
                        <button
                            onClick={() => window.print()}
                            className="px-4 py-2 bg-guinea-green text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition flex items-center gap-2"
                        >
                            <Icons.Print className="w-4 h-4" />
                            Imprimir Oficial
                        </button>
                    </div>
                </div>
                <div id="printable-area" className="shadow-2xl">
                    <OfficialReportCard report={report} student={currentStudent} isPreview={false} />
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Gestión de Calificaciones</h2>
                    <p className="text-slate-500">Clase: 2º ESO - Grupo A</p>
                </div>
                <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-gray-200">
                    {MOCK_STUDENTS.map(student => (
                        <button
                            key={student.id}
                            onClick={() => { setSelectedStudentId(student.id); setIsEditing(false); }}
                            className={`px-3 py-1.5 text-sm rounded-md transition ${selectedStudentId === student.id ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-600 hover:bg-gray-100'}`}
                        >
                            {student.firstName} {student.lastName1}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Grade Entry Form */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <div>
                            <h3 className="font-bold text-lg">{currentStudent?.lastName1} {currentStudent?.lastName2}, {currentStudent?.firstName}</h3>
                            <p className="text-xs text-slate-400 font-mono">{currentStudent?.matricula}</p>
                        </div>
                        <div className="flex gap-2">
                            {report.status === GradeStatus.LOCKED ? (
                                <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full text-xs font-bold border border-emerald-100">
                                    <Icons.Lock className="w-3 h-3" />
                                    Boletín Cerrado
                                </div>
                            ) : (
                                <>
                                    {!isEditing ? (
                                        <button onClick={() => setIsEditing(true)} className="text-blue-600 text-sm font-medium hover:underline">
                                            Editar Notas
                                        </button>
                                    ) : (
                                        <button onClick={() => setIsEditing(false)} className="text-slate-500 text-sm hover:text-slate-700">
                                            Cancelar
                                        </button>
                                    )}
                                </>
                            )}
                        </div>
                    </div>

                    <div className="p-0">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-50 text-slate-500 font-medium border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4">Asignatura</th>
                                    <th className="px-6 py-4 w-32 text-center">Nota (0-10)</th>
                                    <th className="px-6 py-4 w-32 text-center">Estado</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {MOCK_SUBJECTS.map(subject => {
                                    const grade = report.grades.find(g => g.subjectId === subject.id);
                                    return (
                                        <tr key={subject.id} className="hover:bg-slate-50/50">
                                            <td className="px-6 py-4 font-medium text-slate-700">{subject.name}</td>
                                            <td className="px-6 py-4">
                                                <input
                                                    type="number"
                                                    min="0" max="10" step="0.1"
                                                    disabled={!isEditing || report.status === GradeStatus.LOCKED}
                                                    value={grade?.score || 0}
                                                    onChange={(e) => handleGradeChange(subject.id, e.target.value)}
                                                    className={`w-full text-center p-2 rounded border ${isEditing ? 'border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none bg-white' : 'bg-transparent border-transparent'
                                                        } font-mono`}
                                                />
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${(grade?.score || 0) >= 5 ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'
                                                    }`}>
                                                    {(grade?.score || 0) >= 5 ? 'APTO' : 'SUSPENSO'}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-6 bg-slate-50 border-t border-gray-200 flex justify-between items-center">
                        <div className="text-xs text-slate-500">
                            Última modificación: {new Date().toLocaleDateString()}
                        </div>
                        <div className="flex gap-3">
                            {isEditing && (
                                <button
                                    onClick={() => handleStatusChange(GradeStatus.DRAFT)}
                                    className="px-4 py-2 bg-white border border-gray-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-gray-50"
                                >
                                    Guardar Borrador
                                </button>
                            )}
                            {(isEditing || report.status === GradeStatus.DRAFT) && (
                                <button
                                    onClick={() => handleStatusChange(GradeStatus.LOCKED)}
                                    className="px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-medium hover:bg-slate-900 flex items-center gap-2"
                                >
                                    <Icons.Lock className="w-4 h-4" />
                                    Finalizar y Firmar
                                </button>
                            )}
                            {report.status === GradeStatus.LOCKED && (
                                <button
                                    onClick={() => setShowPreview(true)}
                                    className="px-4 py-2 bg-guinea-green text-white rounded-lg text-sm font-medium hover:bg-emerald-700 flex items-center gap-2 shadow-sm"
                                >
                                    <Icons.Report className="w-4 h-4" />
                                    Emitir Boletín
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* Quick Stats Sidebar */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white p-6 rounded-xl shadow-lg">
                        <h3 className="text-sm uppercase tracking-wider text-slate-400 font-semibold mb-1">Promedio Actual</h3>
                        <div className="text-4xl font-bold font-mono mb-4">
                            {report.grades.length > 0 ? (report.grades.reduce((a, b) => a + b.score, 0) / report.grades.length).toFixed(2) : '-'}
                        </div>
                        <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-guinea-yellow transition-all duration-500"
                                style={{ width: `${(report.grades.reduce((a, b) => a + b.score, 0) / report.grades.length) * 10}%` }}
                            ></div>
                        </div>
                        <p className="text-xs text-slate-400 mt-2">Basado en {report.grades.length} asignaturas evaluadas.</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="font-bold text-slate-800 mb-4">Estado del Estudiante</h3>
                        <ul className="space-y-3">
                            <li className="flex justify-between text-sm">
                                <span className="text-slate-500">Conducta</span>
                                <span className="font-bold">Bueno (8/10)</span>
                            </li>
                            <li className="flex justify-between text-sm">
                                <span className="text-slate-500">Asistencia</span>
                                <span className="font-bold text-green-600">95%</span>
                            </li>
                            <li className="flex justify-between text-sm">
                                <span className="text-slate-500">Incidencias</span>
                                <span className="font-bold text-slate-800">0</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};