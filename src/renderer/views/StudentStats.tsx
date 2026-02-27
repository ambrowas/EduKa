import { useState, useMemo, useEffect } from 'react';
import { Icons } from '../components/Icons';
import { MOCK_SCHOOLS } from '../mockDataSchools';
import { MOCK_STUDENTS_BASE } from '../mockDataStudents';
import { Student } from '../types';

// Simple seeded PRNG for consistent mock data generation per school
const seededRandom = (seed: number) => {
    let x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
};

// Generate deterministic list of students for a specific school
const getStudentsForSchool = (schoolId: string, count: number): Student[] => {
    if (!schoolId) return [];

    // Create a numeric seed from the school ID string
    let seed = 0;
    for (let i = 0; i < schoolId.length; i++) {
        seed += schoolId.charCodeAt(i);
    }

    const school = MOCK_SCHOOLS.find(s => s.id === schoolId);
    if (!school) return [];

    let grades: string[] = [];
    if (school.level === 'Infantil') {
        grades = ['1º Infantil', '2º Infantil', '3º Infantil'];
    } else if (school.level === 'Primaria') {
        grades = ['1º Primaria', '2º Primaria', '3º Primaria', '4º Primaria', '5º Primaria', '6º Primaria'];
    } else if (school.level === 'ESBA') {
        grades = ['1º ESBA', '2º ESBA', '3º ESBA', '4º ESBA'];
    } else if (school.level === 'Bachillerato') {
        grades = ['1º Bachillerato', '2º Bachillerato'];
    } else {
        grades = ['1º Profesional', '2º Profesional', '3º Profesional'];
    }

    const generatedStudents: Student[] = [];

    // Copy base pool to avoid mutating the original
    const pool = [...MOCK_STUDENTS_BASE];

    for (let i = 0; i < count; i++) {
        // Pick a fake random index based on the seed
        const randomIdx = Math.floor(seededRandom(seed + i) * pool.length);
        const baseStudent = pool[randomIdx];

        // Pick a random grade based on seed
        const gradeIdx = Math.floor(seededRandom(seed + i + 1000) * grades.length);
        const grade = grades[gradeIdx];

        // Adjust DOB year based on grade (roughly)
        const baseDob = new Date(baseStudent.dob);
        const currentYear = new Date().getFullYear();
        let targetAge = 6 + gradeIdx; // default to Primaria logic

        if (school.level === 'Infantil') {
            targetAge = 3 + gradeIdx;
        } else if (school.level === 'ESBA') {
            targetAge = 12 + gradeIdx;
        } else if (school.level === 'Bachillerato') {
            targetAge = 16 + gradeIdx;
        } else if (school.level === 'Profesional') {
            targetAge = 15 + gradeIdx;
        }

        baseDob.setFullYear(currentYear - targetAge - (seededRandom(seed + i + 2000) > 0.5 ? 1 : 0)); // Add slight variance

        generatedStudents.push({
            ...baseStudent,
            id: `STU-${schoolId.split('-')[1]}-${String(i + 1).padStart(4, '0')}`,
            schoolId,
            grade,
            dob: baseDob.toISOString().split('T')[0]
        });
    }

    return generatedStudents;
};

export const StudentStats = () => {
    const [selectedSchoolId, setSelectedSchoolId] = useState<string>('');
    const [selectedDistrict, setSelectedDistrict] = useState<string>('');
    const [selectedGrade, setSelectedGrade] = useState<string>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'table'>('table');
    const [schoolStudents, setSchoolStudents] = useState<Student[]>([]);
    const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

    const districtOpts = useMemo(() => Array.from(new Set(MOCK_SCHOOLS.map(s => s.district))).sort(), []);

    const schoolOpts = useMemo(() => {
        let opts = MOCK_SCHOOLS;
        if (selectedDistrict) {
            opts = opts.filter(s => s.district === selectedDistrict);
        }
        return opts.sort((a, b) => a.name.localeCompare(b.name));
    }, [selectedDistrict]);

    // Handle school clearing when switching districts
    useEffect(() => {
        if (selectedDistrict && selectedSchoolId) {
            const stillValid = schoolOpts.find(s => s.id === selectedSchoolId);
            if (!stillValid) setSelectedSchoolId('');
        }
    }, [selectedDistrict, schoolOpts, selectedSchoolId]);

    useEffect(() => {
        if (selectedSchoolId) {
            const school = MOCK_SCHOOLS.find(s => s.id === selectedSchoolId);
            // Limit to max 250 (our base pool size) to ensure diversity without exact duplicates, 
            // though our pick logic allows duplicates if we ask for more than pool size.
            // Let's just generate a realistic number based on the school's studentsCount, capped for UI performance.
            const countToGen = school ? Math.min(school.studentsCount, 250) : 0;
            setSchoolStudents(getStudentsForSchool(selectedSchoolId, countToGen));
            setSelectedGrade('all'); // Reset grade filter on school change
            setSelectedStudent(null);
        } else {
            // Load global representation (e.g. 5 students from each school)
            const globalStudents: Student[] = [];
            const schoolsToSample = selectedDistrict
                ? MOCK_SCHOOLS.filter(s => s.district === selectedDistrict)
                : MOCK_SCHOOLS;
            for (const school of schoolsToSample) {
                const countToGen = Math.min(school.studentsCount, 5);
                globalStudents.push(...getStudentsForSchool(school.id, countToGen));
            }
            setSchoolStudents(globalStudents);
            setSelectedGrade('all');
            setSelectedStudent(null);
        }
    }, [selectedSchoolId, selectedDistrict]);

    const activeSchool = useMemo(() => MOCK_SCHOOLS.find(s => s.id === selectedSchoolId), [selectedSchoolId]);

    const availableGrades = useMemo(() => {
        if (schoolStudents.length === 0) return [];

        const grades = Array.from(new Set(schoolStudents.map(s => s.grade)));

        // Custom sort order based on level progression
        const orderMap: Record<string, number> = {
            '1º Infantil': 1, '2º Infantil': 2, '3º Infantil': 3,
            '1º Primaria': 4, '2º Primaria': 5, '3º Primaria': 6, '4º Primaria': 7, '5º Primaria': 8, '6º Primaria': 9,
            '1º ESBA': 10, '2º ESBA': 11, '3º ESBA': 12, '4º ESBA': 13,
            '1º Bachillerato': 14, '2º Bachillerato': 15,
            '1º Profesional': 16, '2º Profesional': 17, '3º Profesional': 18
        };

        return grades.sort((a, b) => {
            const valA = orderMap[a] || 99;
            const valB = orderMap[b] || 99;
            return valA - valB;
        });
    }, [schoolStudents]);

    const filteredStudents = useMemo(() => {
        return schoolStudents.filter(student => {
            const matchesSchool = !selectedSchoolId || student.schoolId === selectedSchoolId;
            const matchesGrade = selectedGrade === 'all' || student.grade === selectedGrade;
            const matchesSearch =
                student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.lastName1.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.lastName2.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.matricula.toLowerCase().includes(searchTerm.toLowerCase());

            return matchesSchool && matchesGrade && matchesSearch;
        });
    }, [schoolStudents, selectedGrade, searchTerm, selectedSchoolId]);

    const renderDetailsSidebar = () => {
        if (!selectedStudent || !activeSchool) return null;

        const ageText = `${Math.abs(new Date(Date.now() - new Date(selectedStudent.dob).getTime()).getUTCFullYear() - 1970)} años`;

        // Generate mock history based on current grade
        const allGrades = [
            '1º Infantil', '2º Infantil', '3º Infantil',
            '1º Primaria', '2º Primaria', '3º Primaria', '4º Primaria', '5º Primaria', '6º Primaria',
            '1º ESBA', '2º ESBA', '3º ESBA', '4º ESBA',
            '1º Bachillerato', '2º Bachillerato'
        ];
        // Use the selected student's grade
        const mappedGrade = selectedStudent.grade;
        const currentGradeIdx = allGrades.indexOf(mappedGrade);
        const historyData: any[] = [];

        if (currentGradeIdx > 0) {
            const currentYear = new Date().getFullYear();
            // Seed specific to the student to maintain consistency
            const studentSeed = parseInt(selectedStudent.id.split('-').pop() || '0');

            // Show up to 4 previous years to not clutter the UI
            const startIdx = Math.max(0, currentGradeIdx - 4);

            for (let i = currentGradeIdx - 1; i >= startIdx; i--) {
                const yearSpan = `${currentYear - (currentGradeIdx - i)} - ${currentYear - (currentGradeIdx - i) + 1}`;
                const mathScore = (seededRandom(studentSeed + i) * 5 + 5).toFixed(1); // 5.0 to 10.0
                const langScore = (seededRandom(studentSeed + i + 10) * 5 + 5).toFixed(1);
                const scienceScore = (seededRandom(studentSeed + i + 20) * 5 + 5).toFixed(1);
                const avgScore = ((parseFloat(mathScore) + parseFloat(langScore) + parseFloat(scienceScore)) / 3).toFixed(1);

                historyData.push({
                    grade: allGrades[i],
                    yearSpan,
                    avgScore,
                    passed: parseFloat(avgScore) >= 5.0
                });
            }
        }

        return (
            <div className={`w-96 bg-white rounded-xl shadow-xl border border-gray-200 transition-all duration-300 flex flex-col h-full transform translate-x-0 shrink-0`}>
                <div className="bg-guinea-blue/5 p-4 border-b border-guinea-blue/10 flex justify-between items-start">
                    <div className="flex gap-3 items-center">
                        <div className="relative">
                            <img src={selectedStudent.photoUrl} alt="Estudiante" className="w-14 h-14 rounded-full border-2 border-white shadow-md object-cover" />
                            <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${selectedStudent.gender === 'M' ? 'bg-blue-500' : 'bg-pink-500'}`}></div>
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-guinea-blue">{selectedStudent.id}</span>
                            </div>
                            <h3 className="font-bold text-lg text-slate-800 leading-tight mt-1 truncate max-w-[180px]" title={`${selectedStudent.firstName} ${selectedStudent.lastName1} ${selectedStudent.lastName2}`}>
                                {selectedStudent.firstName} {selectedStudent.lastName1}
                            </h3>
                            <p className="text-xs text-slate-500 mt-0.5">{selectedStudent.matricula} ({ageText})</p>
                        </div>
                    </div>
                    <button onClick={() => setSelectedStudent(null)} className="text-slate-400 hover:text-slate-600 bg-white rounded-full p-1 shadow-sm border border-gray-100">
                        <Icons.Close className="w-4 h-4" />
                    </button>
                </div>

                <div className="p-5 space-y-6 flex-1 overflow-y-auto">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                            <label className="text-xs text-slate-500 block mb-1">Curso Actual</label>
                            <span className="bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded text-xs">{selectedStudent.grade}</span>
                        </div>
                        <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-right">
                            <label className="text-xs text-slate-500 block mb-1">Nacimiento</label>
                            <span className="text-sm font-bold text-slate-700">{new Date(selectedStudent.dob).toLocaleDateString()}</span>
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-3">
                            <label className="text-xs text-slate-500 uppercase font-semibold">Expediente Académico Previo</label>
                            <Icons.Report className="w-4 h-4 text-slate-300" />
                        </div>

                        {historyData.length === 0 ? (
                            <div className="text-center p-4 bg-slate-50 rounded-lg border border-dashed border-slate-300 text-sm text-slate-500">
                                Sin historial previo disponible.
                            </div>
                        ) : (
                            <div className="space-y-3 relative before:absolute before:inset-0 before:ml-[1.1rem] before:-translate-x-px before:h-full before:w-0.5 before:bg-slate-200">
                                {historyData.map((record, idx) => (
                                    <div key={idx} className="relative flex items-start gap-4">
                                        <div className={`mt-1 flex items-center justify-center w-8 h-8 rounded-full border-4 border-white shadow-sm shrink-0 z-10 ${record.passed ? 'bg-guinea-green text-white' : 'bg-orange-500 text-white'}`}>
                                            {record.passed ? <Icons.Check className="w-4 h-4" /> : <Icons.Alert className="w-4 h-4" />}
                                        </div>
                                        <div className="flex-1 bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                            <div className="flex justify-between items-center mb-1">
                                                <h4 className="font-bold text-slate-800 text-sm">{record.grade}</h4>
                                                <span className="text-xs text-slate-400 font-mono">{record.yearSpan}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs text-slate-500">Nota Media</span>
                                                <span className={`text-base font-black ${record.passed ? 'text-guinea-green' : 'text-orange-500'}`}>{record.avgScore}/10</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-4 border-t border-slate-100 bg-slate-50">
                    <button className="w-full flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 py-2.5 px-4 rounded-lg text-sm font-bold transition-colors shadow-sm">
                        <Icons.Search className="w-4 h-4" />
                        Ver Boletín Detallado Actual
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="flex flex-col h-[calc(100vh-6rem)] animate-in fade-in duration-500 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden relative">

            {/* Header and Filters */}
            <div className="p-6 border-b border-gray-100 bg-slate-50/50">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Alumnado</h2>
                        <p className="text-xs text-slate-500 mt-1">Directorio nacional de estudiantes. Seleccione un centro específico para ver métricas locales.</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-4">
                    <div className="flex-1 min-w-[250px]">
                        <select
                            value={selectedSchoolId}
                            onChange={(e) => setSelectedSchoolId(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-guinea-blue/20 font-medium text-slate-700"
                        >
                            <option value="">{selectedDistrict ? `Todos los centros de ${selectedDistrict}` : 'A Nivel Nacional (Todos los Centros)'}</option>
                            {schoolOpts.map(school => (
                                <option key={school.id} value={school.id}>
                                    {school.name} ({school.code || school.district})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex-1 min-w-[200px] relative">
                        <Icons.Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Buscar por nombre o num. matrícula..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-guinea-blue/20"
                        />
                    </div>

                    <div className="w-56">
                        <select
                            value={selectedDistrict}
                            onChange={(e) => setSelectedDistrict(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-guinea-blue/20 font-medium text-slate-700"
                        >
                            <option value="">Todos los Distritos</option>
                            {districtOpts.map(dist => (
                                <option key={dist} value={dist}>{dist}</option>
                            ))}
                        </select>
                    </div>

                    <div className="w-48">
                        <select
                            value={selectedGrade}
                            onChange={(e) => setSelectedGrade(e.target.value)}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-guinea-blue/20"
                        >
                            <option value="all">Todos los Cursos</option>
                            {availableGrades.map(grade => (
                                <option key={grade} value={grade}>{grade}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex border border-gray-200 rounded-lg overflow-hidden bg-white">
                        <button
                            onClick={() => setViewMode('table')}
                            className={`px-3 py-2 flex items-center justify-center transition-colors ${viewMode === 'table' ? 'bg-slate-100 text-guinea-blue' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            <Icons.Menu className="w-4 h-4" />
                        </button>
                        <div className="w-px bg-gray-200 h-full"></div>
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`px-3 py-2 flex items-center justify-center transition-colors ${viewMode === 'grid' ? 'bg-slate-100 text-guinea-blue' : 'text-slate-400 hover:text-slate-600'}`}
                        >
                            <Icons.Dashboard className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="flex flex-1 overflow-hidden bg-slate-50/30">
                <>
                    <div className="h-full flex-1 overflow-y-auto p-4 md:p-6">

                        {/* Summary Bar */}
                        <div className="mb-6 flex items-center justify-between bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-guinea-blue/10 rounded-full text-guinea-blue">
                                    <Icons.Users className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-800">
                                        {activeSchool
                                            ? activeSchool.name
                                            : selectedDistrict
                                                ? `Distrito de ${selectedDistrict}`
                                                : 'Listado Nacional'}
                                    </h3>
                                    <p className="text-sm text-slate-500">{filteredStudents.length} estudiantes listados {activeSchool && `(Total del centro: ${activeSchool.studentsCount})`}</p>
                                </div>
                            </div>
                        </div>

                        {filteredStudents.length === 0 ? (
                            <div className="text-center p-12 text-slate-500 bg-white rounded-lg border border-dashed border-slate-300">
                                No se encontraron estudiantes que coincidan con los filtros actuales.
                            </div>
                        ) : viewMode === 'table' ? (
                            <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-gray-200">
                                        <tr>
                                            <th className="px-6 py-4">Estudiante</th>
                                            <th className="px-6 py-4">Matrícula</th>
                                            <th className="px-6 py-4">Fecha Nacimiento</th>
                                            <th className="px-6 py-4">Sexo</th>
                                            <th className="px-6 py-4">Curso Actual</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {filteredStudents.map((student) => (
                                            <tr
                                                key={student.id}
                                                onClick={() => setSelectedStudent(student)}
                                                className={`hover:bg-slate-50 transition-colors cursor-pointer ${selectedStudent?.id === student.id ? 'bg-guinea-blue/5' : ''}`}
                                            >
                                                <td className="px-6 py-3 flex items-center gap-4">
                                                    <img src={student.photoUrl} alt="Foto" className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                                                    <div>
                                                        <div className="font-bold text-slate-800">{student.firstName} {student.lastName1} {student.lastName2}</div>
                                                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{student.id}</div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-3 font-mono text-slate-600 text-xs">
                                                    <div className="flex items-center gap-2">
                                                        <Icons.Scan className="w-3 h-3 text-slate-400" />
                                                        {student.matricula}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-3 text-slate-600">
                                                    {new Date(student.dob).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-3">
                                                    <span className={`px-2 py-1 rounded text-xs font-bold ${student.gender === 'M' ? 'bg-blue-50 text-blue-700' : 'bg-pink-50 text-pink-700'}`}>
                                                        {student.gender === 'M' ? 'Hombre' : 'Mujer'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-3">
                                                    <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-semibold">
                                                        {student.grade}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {filteredStudents.map((student) => (
                                    <div
                                        key={student.id}
                                        onClick={() => setSelectedStudent(student)}
                                        className={`bg-white p-4 rounded-xl border ${selectedStudent?.id === student.id ? 'border-guinea-blue shadow-md' : 'border-slate-200 shadow-sm'} hover:shadow-md transition-shadow group flex flex-col items-center text-center relative overflow-hidden cursor-pointer`}
                                    >
                                        <div className={`absolute top-0 right-0 w-16 h-16 transform translate-x-8 -translate-y-8 rounded-full opacity-20 ${student.gender === 'M' ? 'bg-blue-500' : 'bg-pink-500'}`}></div>

                                        <img src={student.photoUrl} alt="Foto" className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md relative z-10 bg-slate-100" />

                                        <div className="mt-4 relative z-10 w-full">
                                            <h4 className="font-bold text-slate-800 truncate" title={`${student.firstName} ${student.lastName1} ${student.lastName2}`}>
                                                {student.firstName} {student.lastName1}
                                            </h4>
                                            <div className="text-xs text-slate-500 truncate">{student.lastName2}</div>

                                            <div className="mt-4 space-y-2">
                                                <div className="bg-slate-50 p-2 rounded text-xs font-semibold text-slate-700 border border-slate-100">
                                                    {student.grade}
                                                </div>
                                                <div className="flex justify-between items-center text-xs text-slate-500 px-1">
                                                    <span className="font-mono">{student.matricula}</span>
                                                    <span>{Math.abs(new Date(Date.now() - new Date(student.dob).getTime()).getUTCFullYear() - 1970)} años</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    {selectedStudent && renderDetailsSidebar()}
                </>
            </div>
        </div>
    );
};
