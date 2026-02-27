import { useState, useMemo } from 'react';
import { Icons } from '../components/Icons';
import { MOCK_SCHOOLS } from '../mockDataSchools';
import { MOCK_GRADE_RECORDS } from '../mockDataGrades';
import { GradeRecord, Trimester } from '../types';

export const GradesVerification = () => {
    const [selectedDistrict, setSelectedDistrict] = useState<string>('');
    const [selectedSchoolId, setSelectedSchoolId] = useState<string>('');
    const [selectedTrimester, setSelectedTrimester] = useState<Trimester | 'Todos'>('Todos');
    const [statusFilter, setStatusFilter] = useState<'Todos' | 'Pendiente' | 'Verificado' | 'Rechazado'>('Todos');

    const [records, setRecords] = useState<GradeRecord[]>(MOCK_GRADE_RECORDS);
    const [selectedRecord, setSelectedRecord] = useState<GradeRecord | null>(null);

    const districtOpts = useMemo(() => Array.from(new Set(MOCK_SCHOOLS.map(s => s.district))).sort(), []);

    const schoolOpts = useMemo(() => {
        let opts = MOCK_SCHOOLS;
        if (selectedDistrict) {
            opts = opts.filter(s => s.district === selectedDistrict);
        }
        return opts.sort((a, b) => a.name.localeCompare(b.name));
    }, [selectedDistrict]);

    const filteredRecords = useMemo(() => {
        return records.filter(record => {
            const school = MOCK_SCHOOLS.find(s => s.id === record.schoolId);

            const matchesDistrict = !selectedDistrict || school?.district === selectedDistrict;
            const matchesSchool = !selectedSchoolId || record.schoolId === selectedSchoolId;
            const matchesTrimester = selectedTrimester === 'Todos' || record.trimester === selectedTrimester;
            const matchesStatus = statusFilter === 'Todos' || record.status === statusFilter;

            return matchesDistrict && matchesSchool && matchesTrimester && matchesStatus;
        });
    }, [records, selectedDistrict, selectedSchoolId, selectedTrimester, statusFilter]);

    // KPIs
    const pendingCount = records.filter(r => r.status === 'Pendiente').length;
    const verifiedCount = records.filter(r => r.status === 'Verificado').length;
    const rejectedCount = records.filter(r => r.status === 'Rechazado').length;

    const handleApprove = () => {
        if (!selectedRecord) return;

        const timestamp = new Date().toISOString();
        const yearBase = selectedRecord.year.split('-')[0];
        const trmCode = selectedRecord.trimester.charAt(0) + 'T';
        const newCode = `EDUK-${yearBase}-${trmCode}-${selectedRecord.schoolId.split('-').pop()}-ACTA${String(Math.floor(Math.random() * 9000) + 1000)}`;

        const updated = records.map(r => {
            if (r.id === selectedRecord.id) {
                return {
                    ...r,
                    status: 'Verificado' as const,
                    verifiedAt: timestamp,
                    verifiedBy: 'Admin Central',
                    verificationCode: newCode
                };
            }
            return r;
        });

        setRecords(updated);
        setSelectedRecord(updated.find(r => r.id === selectedRecord.id) || null);
    };

    const handleReject = () => {
        if (!selectedRecord) return;

        const updated = records.map(r => {
            if (r.id === selectedRecord.id) {
                return {
                    ...r,
                    status: 'Rechazado' as const,
                };
            }
            return r;
        });

        setRecords(updated);
        setSelectedRecord(updated.find(r => r.id === selectedRecord.id) || null);
    };

    const renderVerificationModal = () => {
        if (!selectedRecord) return null;
        const school = MOCK_SCHOOLS.find(s => s.id === selectedRecord.schoolId);

        return (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">

                    {/* Modal Header */}
                    <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                        <div>
                            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                <Icons.Report className="w-5 h-5 text-guinea-blue" />
                                Acta de Calificaciones
                            </h3>
                            <p className="text-sm text-slate-500 font-mono mt-1">{selectedRecord.id}</p>
                        </div>
                        <button onClick={() => setSelectedRecord(null)} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200 transition-colors">
                            <Icons.Close className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Modal Body */}
                    <div className="p-6 overflow-y-auto flex-1 space-y-6">

                        {/* School & Context Info */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Centro Remitente</p>
                                <p className="font-bold text-slate-800">{school?.name}</p>
                                <p className="text-sm text-slate-600">{school?.district}</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Periodo Evaluado</p>
                                <p className="font-bold text-slate-800">{selectedRecord.trimester}</p>
                                <p className="text-sm text-slate-600">Curso Académico {selectedRecord.year}</p>
                            </div>
                        </div>

                        {/* Grade Details */}
                        <div>
                            <h4 className="font-bold text-slate-800 mb-3 border-b border-slate-100 pb-2">Resumen de Evaluación</h4>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="text-center p-3 bg-blue-50/50 rounded-lg border border-blue-100">
                                    <p className="text-xs text-slate-500 mb-1">Curso / Nivel</p>
                                    <p className="font-bold text-blue-900">{selectedRecord.gradeLevel}</p>
                                </div>
                                <div className="text-center p-3 bg-blue-50/50 rounded-lg border border-blue-100">
                                    <p className="text-xs text-slate-500 mb-1">Alumnos Evaluados</p>
                                    <p className="font-bold text-blue-900">{selectedRecord.totalStudents}</p>
                                </div>
                                <div className="text-center p-3 bg-blue-50/50 rounded-lg border border-blue-100">
                                    <p className="text-xs text-slate-500 mb-1">Nota Media Global</p>
                                    <p className="font-bold text-blue-900">{selectedRecord.averageScore} / 10</p>
                                </div>
                            </div>
                        </div>

                        {/* Stats & Fraud Detection Placeholder */}
                        <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex gap-3 items-start">
                            <Icons.Alert className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                            <div>
                                <h5 className="font-bold text-orange-800 text-sm">Análisis de Integridad Automático</h5>
                                <p className="text-xs text-orange-700 mt-1">
                                    La tasa de aprobados ({selectedRecord.passRate}%) se encuentra dentro del rango histórico esperado para este centro (desviación &lt; 5%). No se detectan anomalías algorítmicas en la distribución de notas.
                                </p>
                            </div>
                        </div>

                        {/* Verified State View */}
                        {selectedRecord.status === 'Verificado' && (
                            <div className="mt-6 border-t border-slate-100 pt-6">
                                <div className="bg-guinea-green/10 p-5 rounded-2xl border border-guinea-green/20 flex flex-col md:flex-row items-center gap-6">
                                    <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-200">
                                        {/* Mock QR Code Pattern using generic SVG blocks */}
                                        <svg width="80" height="80" viewBox="0 0 4 4" xmlns="http://www.w3.org/2000/svg" className="text-slate-800 fill-current">
                                            <path d="M0,0 h1 v1 h-1 z M2,0 h2 v1 h-2 z M0,1 h2 v1 h-2 z M3,1 h1 v1 h-1 z M0,2 h1 v1 h-1 z M2,2 h1 v1 h-1 z M0,3 h2 v1 h-2 z M3,3 h1 v1 h-1 z" />
                                        </svg>
                                    </div>
                                    <div className="flex-1 text-center md:text-left">
                                        <div className="inline-flex items-center gap-1 bg-guinea-green text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider mb-2">
                                            <Icons.Check className="w-3 h-3" /> Sellado Constitucional
                                        </div>
                                        <h4 className="font-bold text-slate-800 text-sm">Validación Anti-Fraude Emitida</h4>
                                        <p className="text-xs text-slate-600 mt-1">Este acta ha sido validada permanentemente. Cualquier boletín derivado porta este ID inmutable.</p>
                                        <div className="mt-3 bg-white px-3 py-2 rounded-lg border border-guinea-green/30 font-mono text-sm font-bold text-guinea-green text-center tracking-widest">
                                            {selectedRecord.verificationCode}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex justify-between items-center mt-3 px-2 text-xs text-slate-500">
                                    <span>Verificado por: {selectedRecord.verifiedBy}</span>
                                    <span>{new Date(selectedRecord.verifiedAt!).toLocaleString()}</span>
                                </div>
                            </div>
                        )}

                    </div>

                    {/* Modal Actions */}
                    <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
                        <button onClick={() => setSelectedRecord(null)} className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-200 transition-colors">
                            Cerrar
                        </button>

                        {selectedRecord.status === 'Pendiente' && (
                            <>
                                <button onClick={handleReject} className="px-4 py-2 rounded-lg text-sm font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors">
                                    Rechazar Visado
                                </button>
                                <button onClick={handleApprove} className="px-5 py-2 rounded-lg text-sm font-semibold text-white bg-guinea-blue hover:bg-blue-700 transition-colors shadow-sm flex items-center gap-2">
                                    <Icons.Check className="w-4 h-4" />
                                    Aprobar y Sellar Permanente
                                </button>
                            </>
                        )}

                        {selectedRecord.status === 'Verificado' && (
                            <button className="px-5 py-2 rounded-lg text-sm font-semibold text-guinea-blue bg-blue-50 hover:bg-blue-100 border border-guinea-blue/20 transition-colors shadow-sm flex items-center gap-2">
                                <Icons.Report className="w-4 h-4" />
                                Descargar Certificado
                            </button>
                        )}
                    </div>

                </div>
            </div>
        );
    };

    return (
        <div className="flex flex-col h-[calc(100vh-6rem)] animate-in fade-in duration-500 bg-slate-50">

            {/* Top KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                        <Icons.Report className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-slate-500 text-sm font-medium">Actas Pendientes</p>
                        <h3 className="text-2xl font-bold text-slate-800">{pendingCount}</h3>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                        <Icons.Check className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-slate-500 text-sm font-medium">Actas Verificadas</p>
                        <h3 className="text-2xl font-bold text-slate-800">{verifiedCount}</h3>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                        <Icons.Alert className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-slate-500 text-sm font-medium">Actas Rechazadas</p>
                        <h3 className="text-2xl font-bold text-slate-800">{rejectedCount}</h3>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">

                {/* Filters */}
                <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-wrap gap-4 items-center">
                    <div className="flex-1 min-w-[300px]">
                        <h2 className="text-lg font-bold text-slate-800">Verificación de Calificaciones</h2>
                        <p className="text-xs text-slate-500">Selle digitalmente las actas para emitir boletines oficiales anti-fraude.</p>
                    </div>

                    <div className="flex gap-3 flex-wrap">
                        <select
                            value={selectedDistrict}
                            onChange={(e) => setSelectedDistrict(e.target.value)}
                            className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-guinea-blue/20 outline-none"
                        >
                            <option value="">Todos los Distritos</option>
                            {districtOpts.map(d => <option key={d} value={d}>{d}</option>)}
                        </select>

                        <select
                            value={selectedSchoolId}
                            onChange={(e) => setSelectedSchoolId(e.target.value)}
                            className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-guinea-blue/20 outline-none max-w-[200px]"
                        >
                            <option value="">Todos los Centros</option>
                            {schoolOpts.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>

                        <select
                            value={selectedTrimester}
                            onChange={(e) => setSelectedTrimester(e.target.value as any)}
                            className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-guinea-blue/20 outline-none"
                        >
                            <option value="Todos">Todos los Trimestres</option>
                            <option value="1er Trimestre">1er Trimestre</option>
                            <option value="2do Trimestre">2do Trimestre</option>
                            <option value="3er Trimestre">3er Trimestre</option>
                        </select>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as any)}
                            className="px-3 py-2 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-guinea-blue/20 outline-none font-semibold text-slate-700 bg-white"
                        >
                            <option value="Todos">Cualquier Estado</option>
                            <option value="Pendiente">Pendientes de Visar</option>
                            <option value="Verificado">Verificados Oficiales</option>
                            <option value="Rechazado">Rechazados</option>
                        </select>
                    </div>
                </div>

                {/* Table */}
                <div className="flex-1 overflow-auto">
                    {filteredRecords.length === 0 ? (
                        <div className="p-12 text-center text-slate-500">
                            No hay actas que coincidan con los filtros seleccionados.
                        </div>
                    ) : (
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-50 sticky top-0 z-10 border-b border-slate-200">
                                <tr>
                                    <th className="px-6 py-4">Centro Docente</th>
                                    <th className="px-6 py-4">Referencia Acta</th>
                                    <th className="px-6 py-4">Trimestre / Curso</th>
                                    <th className="px-6 py-4 text-center">Datos Rendimiento</th>
                                    <th className="px-6 py-4">Estado Emisión</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {filteredRecords.map(record => {
                                    const school = MOCK_SCHOOLS.find(s => s.id === record.schoolId);
                                    return (
                                        <tr key={record.id} className="hover:bg-slate-50 transition-colors group">
                                            <td className="px-6 py-4">
                                                <p className="font-bold text-slate-800">{school?.name}</p>
                                                <p className="text-xs text-slate-500">{school?.district}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="font-mono text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded">
                                                    {record.id}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="font-semibold text-slate-700">{record.trimester}</p>
                                                <p className="text-xs text-slate-500">{record.gradeLevel}</p>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <div className="flex justify-center gap-4 text-xs">
                                                    <div>
                                                        <p className="text-slate-400">Evaluados</p>
                                                        <p className="font-bold text-slate-700">{record.totalStudents}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-slate-400">Media</p>
                                                        <p className="font-bold text-slate-700">{record.averageScore}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                {record.status === 'Pendiente' && (
                                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-700">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></span>
                                                        Pendiente Visado
                                                    </span>
                                                )}
                                                {record.status === 'Verificado' && (
                                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                                                        <Icons.Check className="w-3 h-3" />
                                                        Validado
                                                    </span>
                                                )}
                                                {record.status === 'Rechazado' && (
                                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-700">
                                                        <Icons.Close className="w-3 h-3" />
                                                        Rechazado
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => setSelectedRecord(record)}
                                                    className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-guinea-blue hover:bg-slate-50 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 shadow-sm"
                                                >
                                                    Proceder
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {renderVerificationModal()}
        </div>
    );
};
