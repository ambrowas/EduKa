const fs = require('fs');

// We need to read MOCK_SCHOOLS to attach grades to actual schools
let MOCK_SCHOOLS = [];
try {
    const schoolsFileData = fs.readFileSync('src/renderer/mockDataSchools.ts', 'utf8');
    // very hacky way to extract the json array from the typescript file
    const match = schoolsFileData.match(/export const MOCK_SCHOOLS: SchoolGeoData\[\] = (\[.*\]);/s);
    if (match && match[1]) {
        MOCK_SCHOOLS = JSON.parse(match[1]);
    }
} catch (e) {
    console.warn("Could not parse MOCK_SCHOOLS, generating some defaults", e);
    MOCK_SCHOOLS = [
        { id: 'BN-001', district: 'Bioko Norte', name: 'NUESTRA SENORA DEL PILAR', level: 'Primaria' },
        { id: 'LIT-019', district: 'Litoral', name: 'Colegio Español de Bata', level: 'Bachillerato' }
    ];
}

const seededRandom = (seed) => {
    let x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
};

const getGradesForLevel = (level) => {
    let grades = [];
    if (level === 'Infantil') {
        grades = ['1º Infantil', '2º Infantil', '3º Infantil'];
    } else if (level === 'Primaria') {
        grades = ['1º Primaria', '2º Primaria', '3º Primaria', '4º Primaria', '5º Primaria', '6º Primaria'];
    } else if (level === 'ESBA' || level === 'Secundaria') {
        grades = ['1º ESBA', '2º ESBA', '3º ESBA', '4º ESBA'];
    } else if (level === 'Bachillerato') {
        grades = ['1º Bachillerato', '2º Bachillerato'];
    } else {
        grades = ['1º Profesional', '2º Profesional', '3º Profesional'];
    }
    return grades;
};

const mockGrades = [];
let idCounter = 1;

// Define a pool of 20 schools to create actas for
const sampleSchools = MOCK_SCHOOLS.slice(0, 20);

const trimesters = ['1er Trimestre', '2do Trimestre']; // only 1st and 2nd term so far in the year
const currentYear = '2025-2026';

sampleSchools.forEach((school) => {
    const grades = getGradesForLevel(school.level);

    // Pick 2-3 random grades from this school that submitted their ACTAS
    const gradesToSubmitCount = 2 + Math.floor(Math.random() * 2);

    for (let i = 0; i < gradesToSubmitCount; i++) {
        const gradeLvl = grades[Math.floor(Math.random() * grades.length)];
        const trimester = trimesters[Math.floor(Math.random() * trimesters.length)];

        // Random stats
        const totalStudents = 20 + Math.floor(Math.random() * 20);
        const averageScore = Number((5 + Math.random() * 4).toFixed(1)); // 5.0 to 9.0
        const passRate = Number((50 + Math.random() * 50).toFixed(1)); // 50% to 100%

        // Determine status: most are Pending, some are Verified, rarely Rejected
        const statusRand = Math.random();
        let status = 'Pendiente';
        let verifiedAt = undefined;
        let verifiedBy = undefined;
        let verificationCode = undefined;

        if (statusRand > 0.6) {
            status = 'Verificado';
            verifiedAt = new Date(Date.now() - Math.random() * 10000000000).toISOString().split('T')[0];
            verifiedBy = 'Admin Central';
            // Mock robust QR UUID linked to student data (simulated string for the acta itself)
            verificationCode = `EDUK-${currentYear.split('-')[0]}-${trimester.charAt(0)}T-${school.id.split('-').pop()}-ACTA${String(idCounter).padStart(4, '0')}`;
        } else if (statusRand < 0.05) {
            status = 'Rechazado';
        }

        mockGrades.push({
            id: `ACTA-${currentYear.split('-')[0]}-${String(idCounter).padStart(4, '0')}`,
            schoolId: school.id,
            gradeLevel: gradeLvl,
            year: currentYear,
            trimester,
            totalStudents,
            averageScore,
            passRate,
            status,
            verifiedAt,
            verifiedBy,
            verificationCode
        });

        idCounter++;
    }
});

// Generate TS file content
const fileContent = `import { GradeRecord } from '../types';\n\nexport const MOCK_GRADE_RECORDS: GradeRecord[] = ${JSON.stringify(mockGrades, null, 4)};\n`;

fs.writeFileSync('src/renderer/mockDataGrades.ts', fileContent);
console.log('Generated mock grade records successfully in src/renderer/mockDataGrades.ts!');
