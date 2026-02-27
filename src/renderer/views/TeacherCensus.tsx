import { useState, useMemo } from 'react';
import { Icons } from '../components/Icons';
import { MOCK_TEACHERS } from '../mockDataTeachers';
import { SCHOOL_LOCATIONS } from '../constants';
import { Teacher } from '../types';

export const TeacherCensus = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSchool, setSelectedSchool] = useState<string>('all');
    const [selectedSpecialization, setSelectedSpecialization] = useState<string>('all');
    const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
    const [cvPreviewTeacher, setCvPreviewTeacher] = useState<Teacher | null>(null);

    // Derive unique lists for filters
    const uniqueSchools = useMemo(() => {
        const schoolIds = new Set(MOCK_TEACHERS.map(t => t.schoolId));
        return SCHOOL_LOCATIONS.filter(s => schoolIds.has(s.id)).sort((a, b) => a.name.localeCompare(b.name));
    }, []);

    const uniqueSpecs = useMemo(() => {
        return Array.from(new Set(MOCK_TEACHERS.map(t => t.specialization))).sort();
    }, []);

    const filteredTeachers = useMemo(() => {
        return MOCK_TEACHERS.filter(teacher => {
            const matchesSearch =
                teacher.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                teacher.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                teacher.dip.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesSchool = selectedSchool === 'all' || teacher.schoolId === selectedSchool;
            const matchesSpec = selectedSpecialization === 'all' || teacher.specialization === selectedSpecialization;

            return matchesSearch && matchesSchool && matchesSpec;
        });
    }, [searchTerm, selectedSchool, selectedSpecialization]);

    const getSchoolName = (schoolId: string) => {
        return SCHOOL_LOCATIONS.find(s => s.id === schoolId)?.name || 'Centro Desconocido';
    };

    const statusColors: Record<string, string> = {
        'Activo': 'bg-green-100 text-green-800',
        'Baja Médica': 'bg-orange-100 text-orange-800',
        'Permiso': 'bg-blue-100 text-blue-800',
        'Jubilado': 'bg-slate-200 text-slate-800'
    };

    const renderCvModal = () => {
        if (!cvPreviewTeacher) return null;

        const school = SCHOOL_LOCATIONS.find(s => s.id === cvPreviewTeacher.schoolId);

        return (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300 p-4">
                <div className="bg-slate-100 w-full max-w-4xl h-[90vh] rounded-xl shadow-2xl overflow-hidden flex flex-col relative border border-slate-300 transform scale-100 animate-in zoom-in-95 duration-200">

                    {/* Toolbar (Mock PDF Viewer Header) */}
                    <div className="bg-slate-800 text-slate-300 px-4 py-3 flex items-center justify-between shadow-md z-10">
                        <div className="flex items-center gap-3">
                            <Icons.Pdf className="w-5 h-5 text-red-400" />
                            <span className="font-mono text-sm tracking-wide">CV_{cvPreviewTeacher.id}_{cvPreviewTeacher.lastName.replace(/\s/g, '_').toUpperCase()}.pdf</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xs bg-slate-700 px-2 py-1 rounded text-slate-400">1 / 1</span>
                            <button className="hover:text-white p-1" title="Descargar PDF"><Icons.Save className="w-4 h-4" /></button>
                            <button className="hover:text-white p-1" title="Imprimir"><Icons.Print className="w-4 h-4" /></button>
                            <div className="w-px h-4 bg-slate-600 mx-2"></div>
                            <button onClick={() => setCvPreviewTeacher(null)} className="hover:text-white p-1 hover:bg-red-500 rounded transition-colors" title="Cerrar vista previa">
                                <Icons.Close className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Document Container */}
                    <div className="flex-1 overflow-y-auto px-4 py-8 bg-slate-200/50">

                        {/* Paper / A4 Page representation */}
                        <div className="bg-white max-w-[210mm] mx-auto min-h-[297mm] shadow-lg rounded-sm p-12 relative print:shadow-none print:m-0 print:p-0">

                            {/* Top Header */}
                            <div className="border-b-4 border-guinea-blue pb-6 mb-8 flex items-end justify-between">
                                <div>
                                    <h1 className="text-4xl font-black text-slate-800 uppercase tracking-tight">{cvPreviewTeacher.firstName} {cvPreviewTeacher.lastName}</h1>
                                    <h2 className="text-xl text-guinea-blue font-semibold mt-1">Docente Especialidad: {cvPreviewTeacher.specialization}</h2>
                                </div>
                                {cvPreviewTeacher.photoUrl && (
                                    <img src={cvPreviewTeacher.photoUrl} alt="CV Foto" className="w-28 h-28 object-cover rounded shadow-md grayscale-[20%]" />
                                )}
                            </div>

                            <div className="grid grid-cols-[1fr_2fr] gap-12">
                                {/* Left Column (Contact & Personal Info) */}
                                <div className="space-y-8 text-sm">
                                    <section>
                                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 pb-2 mb-4">Información Personal</h3>
                                        <ul className="space-y-3 font-medium text-slate-700">
                                            <li><span className="block text-[10px] uppercase text-slate-400 mb-0.5">D.I.P.</span>{cvPreviewTeacher.dip}</li>
                                            {cvPreviewTeacher.birthDate && (
                                                <li><span className="block text-[10px] uppercase text-slate-400 mb-0.5">Fecha de Nacimiento</span>{new Date(cvPreviewTeacher.birthDate).toLocaleDateString()}</li>
                                            )}
                                            <li><span className="block text-[10px] uppercase text-slate-400 mb-0.5">Estado Empleado</span>{cvPreviewTeacher.contractType}</li>
                                        </ul>
                                    </section>

                                    <section>
                                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 pb-2 mb-4">Contacto</h3>
                                        <ul className="space-y-3 text-slate-700">
                                            <li className="flex items-center gap-2"><Icons.Phone className="w-4 h-4 text-guinea-blue" /> {cvPreviewTeacher.phone}</li>
                                            <li className="flex items-center gap-2 break-all"><Icons.Mail className="w-4 h-4 text-guinea-blue" /> {cvPreviewTeacher.email}</li>
                                        </ul>
                                    </section>

                                    <section>
                                        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 pb-2 mb-4">Habilidades Administrativas</h3>
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2"><div className="w-full bg-slate-100 rounded-full h-1.5"><div className="bg-guinea-blue h-1.5 rounded-full w-[90%]"></div></div> <span className="text-[10px] w-8">90%</span></div>
                                            <span className="text-xs text-slate-600 block mb-2">Plataformas Educativas</span>

                                            <div className="flex items-center gap-2"><div className="w-full bg-slate-100 rounded-full h-1.5"><div className="bg-guinea-blue h-1.5 rounded-full w-[70%]"></div></div> <span className="text-[10px] w-8">70%</span></div>
                                            <span className="text-xs text-slate-600 block mb-2">Informes de Rendimiento</span>
                                        </div>
                                    </section>
                                </div>

                                {/* Right Column (Experience & Education) */}
                                <div className="space-y-8">
                                    <section>
                                        <div className="flex items-center gap-2 mb-6">
                                            <div className="bg-guinea-blue/10 p-2 rounded"><Icons.School className="w-5 h-5 text-guinea-blue" /></div>
                                            <h3 className="text-lg font-bold text-slate-800">Trayectoria en Edu.K</h3>
                                        </div>

                                        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px before:h-full before:w-0.5 before:bg-slate-200">

                                            {/* Current Asignment */}
                                            <div className="relative pl-8">
                                                <div className="absolute left-0 top-1.5 w-5 h-5 rounded-full bg-guinea-blue border-4 border-white shadow-sm"></div>
                                                <h4 className="font-bold text-slate-800 text-base">{school?.name || 'Centro Desconocido'}</h4>
                                                <div className="text-sm font-semibold text-guinea-green my-1">Asignación Actual</div>
                                                <p className="text-xs text-slate-500 font-mono mb-2">Desde {new Date(cvPreviewTeacher.hireDate).toLocaleDateString()} — Presente</p>
                                                <p className="text-sm text-slate-600 leading-relaxed">
                                                    Docente de Educación {cvPreviewTeacher.level}. Impartiendo el currículo oficial del ministerio en la especialidad de {cvPreviewTeacher.specialization}. Responsable de evaluación continua y tutoría de estudiantes.
                                                </p>
                                            </div>

                                            {/* Previous Assignments */}
                                            {cvPreviewTeacher.previousAssignments && cvPreviewTeacher.previousAssignments.map((assignment, idx) => (
                                                <div key={idx} className="relative pl-8">
                                                    <div className="absolute left-1 top-1.5 w-3 h-3 rounded-full bg-slate-300 border-2 border-white shadow-sm"></div>
                                                    <h4 className="font-bold text-slate-700 text-base">{assignment.schoolName}</h4>
                                                    <p className="text-xs text-slate-500 font-mono my-1">{assignment.startDate.substring(0, 4)} — {assignment.endDate.substring(0, 4)} ({assignment.durationYears} años)</p>
                                                    <p className="text-sm text-slate-600 leading-relaxed">
                                                        Profesor titular en el distrito correspondiente. Participación activa en las mesas de evaluación y elaboración de actas académicas.
                                                    </p>
                                                </div>
                                            ))}

                                        </div>
                                    </section>

                                    {cvPreviewTeacher.performanceRating && (
                                        <section className="mt-8 pt-8 border-t border-dashed border-slate-200">
                                            <div className="flex items-center justify-between bg-slate-50 p-6 rounded-lg border border-slate-100">
                                                <div>
                                                    <h4 className="text-sm font-bold text-slate-800">Evaluación del Ministerio Central</h4>
                                                    <p className="text-xs text-slate-500 mt-1">Calificación histórica del expediente del docente.</p>
                                                </div>
                                                <div className="text-3xl font-black text-slate-800">
                                                    {cvPreviewTeacher.performanceRating}/10
                                                </div>
                                            </div>
                                        </section>
                                    )}
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        );
    };

    const renderDetailsSidebar = () => {
        if (!selectedTeacher) return null;
        const school = SCHOOL_LOCATIONS.find(s => s.id === selectedTeacher.schoolId);

        // Calculate Age
        let ageText = 'N/A';
        if (selectedTeacher.birthDate) {
            const birthDate = new Date(selectedTeacher.birthDate);
            const ageDifMs = Date.now() - birthDate.getTime();
            const ageDate = new Date(ageDifMs);
            ageText = `${Math.abs(ageDate.getUTCFullYear() - 1970)} años`;
        }

        // Determine performance color
        let perfColor = 'text-guinea-green';
        let perfBg = 'bg-guinea-green/10';
        if (selectedTeacher.performanceRating && selectedTeacher.performanceRating < 7) {
            perfColor = 'text-orange-500';
            perfBg = 'bg-orange-500/10';
        }
        if (selectedTeacher.performanceRating && selectedTeacher.performanceRating < 5) {
            perfColor = 'text-guinea-red';
            perfBg = 'bg-guinea-red/10';
        }

        return (
            <div className={`w-96 bg-white rounded-xl shadow-xl border border-gray-200 transition-all duration-300 flex flex-col h-full transform translate-x-0 shrink-0`}>
                <div className="bg-guinea-blue/5 p-4 border-b border-guinea-blue/10 flex justify-between items-start">
                    <div className="flex gap-3 items-center">
                        {selectedTeacher.photoUrl ? (
                            <img src={selectedTeacher.photoUrl} alt="Teacher" className="w-14 h-14 rounded-full border-2 border-white shadow-md object-cover" />
                        ) : (
                            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-xl font-bold text-guinea-blue border-2 border-guinea-blue/20 shadow-sm">
                                {selectedTeacher.firstName[0]}{selectedTeacher.lastName[0]}
                            </div>
                        )}
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-guinea-blue">{selectedTeacher.id}</span>
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[selectedTeacher.status] || 'bg-slate-100 text-slate-800'}`}>
                                    {selectedTeacher.status}
                                </span>
                            </div>
                            <h3 className="font-bold text-lg text-slate-800 leading-tight mt-1 truncate max-w-[200px]" title={`${selectedTeacher.firstName} ${selectedTeacher.lastName}`}>
                                {selectedTeacher.firstName} {selectedTeacher.lastName}
                            </h3>
                            {selectedTeacher.birthDate && (
                                <p className="text-xs text-slate-500 mt-0.5">{new Date(selectedTeacher.birthDate).toLocaleDateString()} ({ageText})</p>
                            )}
                        </div>
                    </div>
                    <button onClick={() => setSelectedTeacher(null)} className="text-slate-400 hover:text-slate-600 bg-white rounded-full p-1 shadow-sm border border-gray-100">
                        <Icons.Close className="w-4 h-4" />
                    </button>
                </div>

                <div className="p-5 space-y-6 flex-1 overflow-y-auto">
                    {/* PDF Action Button */}
                    <button
                        onClick={() => setCvPreviewTeacher(selectedTeacher)}
                        className="w-full flex items-center justify-center gap-3 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 py-3 px-4 rounded-lg font-bold transition-colors group shadow-sm"
                    >
                        <Icons.Pdf className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
                        <span>Ver Curriculum Vitae (PDF)</span>
                    </button>

                    {/* Performance & Rating Grid */}
                    {selectedTeacher.performanceRating !== undefined && (
                        <div className={`p-3 rounded-lg border ${perfBg} border-transparent flex justify-between items-center`}>
                            <div className="flex flex-col">
                                <span className="text-xs uppercase font-bold text-slate-500">Rendimiento (Histórico)</span>
                                <span className="text-[10px] text-slate-400">Evaluación media anual</span>
                            </div>
                            <div className={`text-2xl font-black ${perfColor}`}>
                                {selectedTeacher.performanceRating}/10
                            </div>
                        </div>
                    )}

                    {/* Contact Info */}
                    <div className="space-y-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <div className="flex items-center gap-3 text-sm text-slate-600">
                            <Icons.Phone className="w-4 h-4 text-slate-400" />
                            <span>{selectedTeacher.phone}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-600">
                            <Icons.Mail className="w-4 h-4 text-slate-400" />
                            <span className="truncate">{selectedTeacher.email}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-600">
                            <Icons.Scan className="w-4 h-4 text-slate-400" />
                            <span className="font-mono">{selectedTeacher.dip}</span>
                        </div>
                    </div>

                    {/* Assignment & Role Grid */}
                    <div>
                        <label className="text-xs text-slate-500 uppercase font-semibold">Asignación Actual ({selectedTeacher.contractType})</label>
                        <div className="mt-2 bg-white border border-gray-200 rounded-lg p-3 shadow-sm flex items-start gap-3">
                            <div className="p-2 bg-guinea-green/10 rounded-lg text-guinea-green">
                                <Icons.School className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-sm text-slate-800">{school?.name || 'Centro Desconocido'}</p>
                                <p className="text-xs text-slate-500 mt-0.5">{school?.district || 'Sin distrito'} • Nivel: {selectedTeacher.level}</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <label className="text-xs text-slate-500">Especialidad</label>
                            <p className="text-sm font-bold text-slate-800 mt-1">{selectedTeacher.specialization}</p>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center justify-between">
                            <label className="text-xs text-slate-500">Antigüedad (Actual)</label>
                            <p className="text-sm font-bold text-slate-800">Alta: {new Date(selectedTeacher.hireDate).getFullYear()}</p>
                        </div>
                    </div>

                    {/* Previous Assignments */}
                    {selectedTeacher.previousAssignments && selectedTeacher.previousAssignments.length > 0 && (
                        <div>
                            <label className="text-xs text-slate-500 uppercase font-semibold">Destinos Previos</label>
                            <div className="mt-2 space-y-2 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                                {selectedTeacher.previousAssignments.map((assignment, idx) => (
                                    <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                        <div className="flex items-center justify-center w-4 h-4 rounded-full border border-white bg-slate-300 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"></div>
                                        <div className="w-[calc(100%-1.5rem)] md:w-[calc(50%-1.5rem)] p-2 rounded border border-slate-100 bg-white shadow-sm">
                                            <div className="flex items-center justify-between space-x-2 mb-1">
                                                <div className="font-bold text-slate-800 text-xs truncate max-w-[150px]">{assignment.schoolName}</div>
                                                <time className="font-mono text-[9px] text-slate-400">{assignment.durationYears} años</time>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Observations (Editable area visually) */}
                    <div>
                        <label className="text-xs text-slate-500 uppercase font-semibold mb-2 block">Anotaciones del Ministerio</label>
                        <textarea
                            className="w-full h-24 p-3 text-sm bg-yellow-50/50 border border-yellow-200 rounded-lg focus:ring-2 focus:ring-yellow-400/20 focus:outline-none resize-none text-slate-700"
                            placeholder="Añadir observaciones sobre el docente..."
                            defaultValue={selectedTeacher.observations}
                        ></textarea>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="flex flex-col h-[calc(100vh-6rem)] animate-in fade-in duration-500 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative">
            {/* CV Modal Overlay */}
            {renderCvModal()}

            {/* Header and Filters */}
            <div className="p-6 border-b border-gray-100 bg-slate-50/50">
                <h2 className="text-xl font-bold text-slate-800 mb-4">Docentes</h2>
                <div className="flex flex-wrap gap-4">
                    <div className="flex-1 min-w-[200px] relative">
                        <Icons.Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Buscar por nombre, apellidos o DIP..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-guinea-blue/20"
                        />
                    </div>
                    <div className="w-64">
                        <select
                            value={selectedSchool}
                            onChange={(e) => setSelectedSchool(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-guinea-blue/20"
                        >
                            <option value="all">Todos los centros escolares...</option>
                            {uniqueSchools.map(school => (
                                <option key={school.id} value={school.id}>{school.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="w-48">
                        <select
                            value={selectedSpecialization}
                            onChange={(e) => setSelectedSpecialization(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-guinea-blue/20"
                        >
                            <option value="all">Todas las especialidades...</option>
                            {uniqueSpecs.map(spec => (
                                <option key={spec} value={spec}>{spec}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex flex-1 overflow-hidden">
                {/* Table */}
                <div className="flex-1 overflow-y-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-gray-200 sticky top-0 z-10">
                            <tr>
                                <th className="px-6 py-4">Docente</th>
                                <th className="px-6 py-4">Centro Asignado</th>
                                <th className="px-6 py-4">Especialidad</th>
                                <th className="px-6 py-4">Contacto</th>
                                <th className="px-6 py-4">Estado</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTeachers.map((teacher) => (
                                <tr
                                    key={teacher.id}
                                    onClick={() => setSelectedTeacher(teacher)}
                                    className={`border-b last:border-0 hover:bg-slate-50 transition-colors cursor-pointer ${selectedTeacher?.id === teacher.id ? 'bg-guinea-blue/5' : ''}`}
                                >
                                    <td className="px-6 py-4">
                                        <div className="font-bold text-slate-800">{teacher.firstName} {teacher.lastName}</div>
                                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{teacher.dip} • {teacher.id}</div>
                                    </td>
                                    <td className="px-6 py-4 w-1/3">
                                        <div className="font-medium text-slate-700 truncate max-w-[250px]" title={getSchoolName(teacher.schoolId)}>
                                            {getSchoolName(teacher.schoolId)}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600">{teacher.specialization}</td>
                                    <td className="px-6 py-4">
                                        <div className="text-slate-600">{teacher.phone}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColors[teacher.status] || 'bg-slate-100 text-slate-800'}`}>
                                            {teacher.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {filteredTeachers.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                        No se encontraron docentes con esos filtros.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Sidebar */}
                {selectedTeacher && renderDetailsSidebar()}
            </div>
        </div>
    );
};
