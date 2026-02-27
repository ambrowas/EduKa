import { useState, useMemo } from 'react';
import { Icons } from '../components/Icons';
import { MOCK_COMPLAINTS } from '../mockDataComplaints';
import { MOCK_SCHOOLS } from '../mockDataSchools';
import { Complaint, ComplaintStatus, ComplaintType } from '../types';

export const ComplaintsModule = () => {
    const [selectedType, setSelectedType] = useState<ComplaintType | 'Todas'>('Todas');
    const [selectedStatus, setSelectedStatus] = useState<ComplaintStatus | 'Todos'>('Todos');
    const [searchTerm, setSearchTerm] = useState('');

    // Using mock data directly, in a real app this would come from an API
    const [complaints, setComplaints] = useState<Complaint[]>(MOCK_COMPLAINTS);
    const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);

    const filteredComplaints = useMemo(() => {
        return complaints.filter(c => {
            const matchesType = selectedType === 'Todas' || c.type === selectedType;
            const matchesStatus = selectedStatus === 'Todos' || c.status === selectedStatus;
            const term = searchTerm.toLowerCase();
            const matchesSearch = c.id.toLowerCase().includes(term) ||
                c.description.toLowerCase().includes(term) ||
                (c.schoolId && c.schoolId.toLowerCase().includes(term)) ||
                (c.district && c.district.toLowerCase().includes(term));

            return matchesType && matchesStatus && matchesSearch;
        });
    }, [complaints, selectedType, selectedStatus, searchTerm]);

    // KPIs
    const newComplaints = complaints.filter(c => c.status === 'Nueva').length;
    const inProgressComplaints = complaints.filter(c => c.status === 'En Investigación').length;
    const resolvedComplaints = complaints.filter(c => c.status === 'Resuelta').length;

    const handleUpdateStatus = (status: ComplaintStatus) => {
        if (!selectedComplaint) return;

        const updated = complaints.map(c => {
            if (c.id === selectedComplaint.id) {
                return { ...c, status };
            }
            return c;
        });

        setComplaints(updated);
        setSelectedComplaint(updated.find(c => c.id === selectedComplaint.id) || null);
    };

    const getTypeColor = (type: ComplaintType) => {
        switch (type) {
            case 'Fraude Académico': return 'bg-orange-100 text-orange-700 border-orange-200';
            case 'Acoso o Bullying': return 'bg-rose-100 text-rose-700 border-rose-200';
            case 'Corrupción': return 'bg-purple-100 text-purple-700 border-purple-200';
            case 'Infraestructura': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'Sugerencia General': return 'bg-slate-100 text-slate-700 border-slate-200';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getStatusColor = (status: ComplaintStatus) => {
        switch (status) {
            case 'Nueva': return 'bg-blue-100 text-blue-700';
            case 'En Investigación': return 'bg-amber-100 text-amber-700';
            case 'Resuelta': return 'bg-emerald-100 text-emerald-700';
            case 'Desestimada': return 'bg-slate-200 text-slate-600';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const renderComplaintModal = () => {
        if (!selectedComplaint) return null;

        const school = selectedComplaint.schoolId ? MOCK_SCHOOLS.find(s => s.id === selectedComplaint.schoolId) : null;

        return (
            <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">

                    {/* Header */}
                    <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-start bg-slate-50">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${getStatusColor(selectedComplaint.status)}`}>
                                    {selectedComplaint.status}
                                </span>
                                <span className={`px-2.5 py-1 rounded border text-xs font-semibold ${getTypeColor(selectedComplaint.type)}`}>
                                    {selectedComplaint.type}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-slate-800">Expediente {selectedComplaint.id}</h3>
                            <p className="text-sm text-slate-500 mt-1">Registrado el {new Date(selectedComplaint.date).toLocaleString()}</p>
                        </div>
                        <button onClick={() => setSelectedComplaint(null)} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200 transition-colors">
                            <Icons.Close className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-6 overflow-y-auto flex-1 space-y-6">

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Centro de Referencia</p>
                                {school ? (
                                    <>
                                        <p className="font-bold text-slate-800">{school.name}</p>
                                        <p className="text-sm text-slate-600">{school.district}</p>
                                    </>
                                ) : (
                                    <p className="font-bold text-slate-800 italic">Genérico / Nacional ({selectedComplaint.district})</p>
                                )}
                            </div>
                            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Información del Denunciante</p>
                                {selectedComplaint.isAnonymous ? (
                                    <div className="flex items-center gap-2 text-slate-700">
                                        <Icons.Lock className="w-4 h-4 text-slate-400" />
                                        <span className="font-semibold italic">Denuncia Anónima Segura</span>
                                    </div>
                                ) : (
                                    <div>
                                        <p className="font-bold text-slate-800">Identidad Revelada</p>
                                        <p className="text-sm text-slate-600">{selectedComplaint.reporterContact}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div>
                            <h4 className="font-bold text-slate-800 mb-2">Descripción del Incidente / Sugerencia</h4>
                            <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                                <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">{selectedComplaint.description}</p>
                            </div>
                        </div>

                        {/* Internal Notes */}
                        <div>
                            <h4 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
                                <Icons.Check className="w-4 h-4 text-slate-400" />
                                Notas Internas y Actuaciones
                            </h4>
                            <div className="space-y-2">
                                {selectedComplaint.internalNotes && selectedComplaint.internalNotes.length > 0 ? (
                                    selectedComplaint.internalNotes.map((note, idx) => (
                                        <div key={idx} className="p-3 bg-blue-50/50 border border-blue-100 rounded-lg text-sm text-slate-700">
                                            {note}
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-sm text-slate-500 italic p-4 bg-slate-50 rounded-lg border border-slate-100">
                                        No hay notas de actuación registradas aún.
                                    </p>
                                )}

                                <div className="mt-3 flex gap-2">
                                    <input type="text" placeholder="Añadir nota o registro de actuación..." className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-guinea-blue/20" />
                                    <button className="px-4 py-2 bg-slate-800 text-white rounded-lg text-sm font-semibold hover:bg-slate-700 transition">Añadir</button>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Actions */}
                    <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
                        <div className="flex gap-2">
                            <span className="text-xs text-slate-500 self-center mr-2">Cambiar Estado:</span>
                            {selectedComplaint.status !== 'En Investigación' && (
                                <button onClick={() => handleUpdateStatus('En Investigación')} className="px-3 py-1.5 text-xs font-semibold rounded bg-amber-100 text-amber-700 hover:bg-amber-200 transition">
                                    En Investigación
                                </button>
                            )}
                            {selectedComplaint.status !== 'Resuelta' && (
                                <button onClick={() => handleUpdateStatus('Resuelta')} className="px-3 py-1.5 text-xs font-semibold rounded bg-emerald-100 text-emerald-700 hover:bg-emerald-200 transition">
                                    Marcar como Resuelta
                                </button>
                            )}
                            {selectedComplaint.status !== 'Desestimada' && (
                                <button onClick={() => handleUpdateStatus('Desestimada')} className="px-3 py-1.5 text-xs font-semibold rounded bg-slate-200 text-slate-700 hover:bg-slate-300 transition">
                                    Desestimar
                                </button>
                            )}
                        </div>
                        <button onClick={() => setSelectedComplaint(null)} className="px-5 py-2 rounded-lg text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-100 transition-colors bg-white shadow-sm">
                            Cerrar
                        </button>
                    </div>

                </div>
            </div>
        );
    };

    return (
        <div className="flex flex-col h-[calc(100vh-6rem)] animate-in fade-in duration-500 bg-slate-50">

            {/* Top KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                        <Icons.Report className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Total Tíquets</p>
                        <h3 className="text-2xl font-bold text-slate-800">{complaints.length}</h3>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                        <Icons.Alert className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Nuevas</p>
                        <h3 className="text-2xl font-bold text-slate-800">{newComplaints}</h3>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                        <Icons.Dashboard className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">En Curso</p>
                        <h3 className="text-2xl font-bold text-slate-800">{inProgressComplaints}</h3>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                        <Icons.Check className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-slate-500 text-xs font-medium uppercase tracking-wider">Resueltas</p>
                        <h3 className="text-2xl font-bold text-slate-800">{resolvedComplaints}</h3>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">

                {/* Header & Filters */}
                <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">Buzón de Quejas y Sugerencias</h2>
                        <p className="text-xs text-slate-500">Gestión de denuncias anónimas, prevención de fraude y sugerencias.</p>
                    </div>

                    <div className="flex gap-3 flex-wrap">
                        <div className="relative min-w-[200px]">
                            <Icons.Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Buscar por exp, colegio..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-guinea-blue/20"
                            />
                        </div>

                        <select
                            value={selectedType}
                            onChange={(e) => setSelectedType(e.target.value as any)}
                            className="px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-guinea-blue/20"
                        >
                            <option value="Todas">Todas las Tipologías</option>
                            <option value="Fraude Académico">Fraude Académico</option>
                            <option value="Acoso o Bullying">Acoso o Bullying</option>
                            <option value="Corrupción">Corrupción</option>
                            <option value="Infraestructura">Infraestructura</option>
                            <option value="Sugerencia General">Sugerencias Generales</option>
                        </select>

                        <select
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value as any)}
                            className="px-3 py-2 text-sm rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-guinea-blue/20 bg-white font-medium"
                        >
                            <option value="Todos">Todos los Estados</option>
                            <option value="Nueva">Nuevas / Sin Asignar</option>
                            <option value="En Investigación">En Investigación</option>
                            <option value="Resuelta">Resueltas</option>
                            <option value="Desestimada">Desestimadas</option>
                        </select>
                    </div>
                </div>

                {/* List Body */}
                <div className="flex-1 overflow-auto p-2">
                    {filteredComplaints.length === 0 ? (
                        <div className="p-12 text-center text-slate-500">
                            No se encontraron quejas ni expedientes con los filtros aplicados.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-2">
                            {filteredComplaints.map(complaint => (
                                <div
                                    key={complaint.id}
                                    onClick={() => setSelectedComplaint(complaint)}
                                    className="p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer flex items-center gap-4 bg-white shadow-sm"
                                >
                                    {/* Icon based on type */}
                                    <div className={`p-3 rounded-xl shrink-0 ${getTypeColor(complaint.type)} bg-opacity-10 border-none`}>
                                        {complaint.type === 'Sugerencia General' ? <Icons.Dashboard className="w-5 h-5" /> : <Icons.Alert className="w-5 h-5" />}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-mono text-xs text-slate-400 font-semibold">{complaint.id}</span>
                                            <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                                            <span className="text-xs font-semibold text-slate-600 truncate">{complaint.type}</span>
                                            {complaint.isAnonymous && (
                                                <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded flex items-center gap-1">
                                                    <Icons.Lock className="w-3 h-3" /> Anónimo
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm font-medium text-slate-800 truncate">{complaint.description}</p>
                                        <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                                            <Icons.School className="w-3 h-3 text-slate-400" />
                                            {complaint.schoolId ? MOCK_SCHOOLS.find(s => s.id === complaint.schoolId)?.name : `Global (${complaint.district})`}
                                        </p>
                                    </div>

                                    <div className="text-right flex flex-col items-end gap-2 shrink-0">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(complaint.status)}`}>
                                            {complaint.status}
                                        </span>
                                        <span className="text-xs text-slate-400">{new Date(complaint.date).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {renderComplaintModal()}
        </div>
    );
}
