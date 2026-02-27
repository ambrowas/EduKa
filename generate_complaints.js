const fs = require('fs');

// Try to read schools to associate complaints
let MOCK_SCHOOLS = [];
try {
    const schoolsFileData = fs.readFileSync('src/renderer/mockDataSchools.ts', 'utf8');
    const match = schoolsFileData.match(/export const MOCK_SCHOOLS: SchoolGeoData\[\] = (\[.*\]);/s);
    if (match && match[1]) {
        MOCK_SCHOOLS = JSON.parse(match[1]);
    }
} catch (e) {
    MOCK_SCHOOLS = [
        { id: 'BN-001', district: 'Bioko Norte', name: 'NUESTRA SENORA DEL PILAR' },
        { id: 'LIT-019', district: 'Litoral', name: 'Colegio Español de Bata' }
    ];
}

const complaintTypes = ['Fraude Académico', 'Acoso o Bullying', 'Corrupción', 'Infraestructura', 'Sugerencia General'];
const statuses = ['Nueva', 'Nueva', 'En Investigación', 'Resuelta', 'Desestimada']; // Weighted towards 'Nueva'
const priorities = ['Alta', 'Media', 'Media', 'Baja'];

const templates = {
    'Fraude Académico': [
        "Se sospecha que hay venta de notas en el curso de {grade}.",
        "El profesor de matemáticas aprueba a alumnos que no asisten a clase.",
        "Alteración de actas en el trimestre pasado."
    ],
    'Acoso o Bullying': [
        "Un grupo de alumnos de {grade} acosa constantemente a compañeros menores.",
        "Comportamiento inapropiado por parte de un docente hacia las alumnas.",
        "Existe una banda operando fuera del colegio extorsionando a los niños."
    ],
    'Corrupción': [
        "El director está cobrando cuotas 'voluntarias' obligatorias para entregar los boletines.",
        "Desvío de material escolar proporcionado por el ministerio.",
        "Matriculaciones fantasma para cobrar subvenciones."
    ],
    'Infraestructura': [
        "El techo del aula de {grade} está a punto de colapsar.",
        "No hay agua corriente en los lavabos desde hace 3 semanas.",
        "Faltan pupitres y los niños se sientan en el suelo."
    ],
    'Sugerencia General': [
        "Deberían implementar un programa de comedor escolar.",
        "Sería bueno tener clases de refuerzo por las tardes.",
        "Sugerimos crear un equipo de fútbol del distrito."
    ]
};

const grades = ['1º Primaria', '2º ESBA', '1º Bachillerato', '3º Infantil'];

const generateComplaints = (count) => {
    const complaints = [];

    for (let i = 1; i <= count; i++) {
        const type = complaintTypes[Math.floor(Math.random() * complaintTypes.length)];
        const school = Math.random() > 0.1 ? MOCK_SCHOOLS[Math.floor(Math.random() * MOCK_SCHOOLS.length)] : null; // 10% general complaints without school
        const isAnonymous = Math.random() > 0.3; // 70% anonymous

        let descTemplate = templates[type][Math.floor(Math.random() * templates[type].length)];
        descTemplate = descTemplate.replace('{grade}', grades[Math.floor(Math.random() * grades.length)]);

        const dateOffset = Math.floor(Math.random() * 60); // up to 60 days ago
        const date = new Date(Date.now() - dateOffset * 24 * 60 * 60 * 1000).toISOString();

        const status = statuses[Math.floor(Math.random() * statuses.length)];
        let statusNotes = [];
        if (status === 'En Investigación') {
            statusNotes.push("Inspector enviado al centro el " + new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toLocaleDateString());
        } else if (status === 'Resuelta') {
            statusNotes.push("Se tomó acción disciplinaria.");
        }

        let priority = priorities[Math.floor(Math.random() * priorities.length)];
        if (type === 'Acoso o Bullying' || type === 'Corrupción') priority = 'Alta';

        complaints.push({
            id: `EXP-2026-${String(i).padStart(4, '0')}`,
            type,
            schoolId: school ? school.id : undefined,
            district: school ? school.district : 'Nacional',
            date,
            description: descTemplate,
            isAnonymous,
            reporterContact: isAnonymous ? undefined : `contacto${i}@ejemplo.gq`,
            status,
            priority,
            internalNotes: statusNotes.length > 0 ? statusNotes : undefined
        });
    }

    // Sort by date descending
    return complaints.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

const mockComplaints = generateComplaints(45);

const fileContent = `import { Complaint } from '../types';

export const MOCK_COMPLAINTS: Complaint[] = ${JSON.stringify(mockComplaints, null, 4)};
`;

fs.writeFileSync('src/renderer/mockDataComplaints.ts', fileContent);
console.log('Generated mock complaints in src/renderer/mockDataComplaints.ts');
