const fs = require('fs');
const path = require('path');

// Read the existing schools to link teachers to them
const schoolsFile = fs.readFileSync(path.join(__dirname, 'src/renderer/mockDataSchools.ts'), 'utf8');
// Very basic extraction of the JSON array from the TS file
const jsonMatch = schoolsFile.match(/export const MOCK_SCHOOLS: SchoolGeoData\[\] = (\[[\s\S]*\]);/);
if (!jsonMatch) {
    console.error("Could not parse MOCK_SCHOOLS from mockDataSchools.ts");
    process.exit(1);
}
const schools = JSON.parse(jsonMatch[1]);

if (schools.length === 0) {
    console.error("No schools found.");
    process.exit(1);
}

const firstNames = ['Carlos', 'Ana', 'María', 'José', 'Miguel', 'Soraya', 'Pedro', 'Felipe', 'Luis', 'Carmen', 'Teresa', 'Juan', 'Lucía', 'David', 'Elena', 'Jorge', 'Marta', 'Alberto', 'Laura', 'Raúl'];
const lastNames = ['Mba', 'Eyang', 'Ondo', 'Nguema', 'Obiang', 'Okomo', 'Edu', 'Mikue', 'Abeso', 'Mangue', 'Oye', 'Envo', 'Bestue', 'Bocari', 'Ndong', 'Nsue', 'Asumu', 'Esono'];
const specializations = ['Matemáticas', 'Lengua y Literatura', 'Ciencias Naturales', 'Historia', 'Inglés', 'Francés', 'Educación Física', 'Informática', 'General'];
const staffRoles = ['Conserje', 'Administrativo', 'Secretario', 'Mantenimiento'];
const teacherStatuses = ['Activo', 'Activo', 'Activo', 'Activo', 'Baja Médica', 'Permiso', 'Jubilado'];
const contractTypes = ['Funcionario', 'Contratado'];

const toTitleCase = (str) => {
    return str.toLowerCase().split(' ').map(word => {
        if (word.length === 0) return word;
        return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');
};

const getRandomDate = (startYear, endYear) => {
    const year = Math.floor(Math.random() * (endYear - startYear + 1)) + startYear;
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const day = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const generateTeacher = (id, dip) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)] + ' ' + lastNames[Math.floor(Math.random() * lastNames.length)];

    // Pick a random school
    const school = schools[Math.floor(Math.random() * schools.length)];

    const specialization = specializations[Math.floor(Math.random() * specializations.length)];
    const status = teacherStatuses[Math.floor(Math.random() * teacherStatuses.length)];
    const contractType = contractTypes[Math.floor(Math.random() * contractTypes.length)];
    const hireDate = getRandomDate(2010, 2025);
    const birthDate = getRandomDate(1960, 2000);

    const phone = `+240 222 ${Math.floor(100000 + Math.random() * 900000)}`;
    const emailDomain = 'edu.gq';
    const emailName = `${firstName.toLowerCase()}.${lastName.split(' ')[0].toLowerCase()}`;
    const email = `${emailName}@${emailDomain}`;

    // Gender approximation based on name for specific avatars
    const isFemale = ['Ana', 'María', 'Soraya', 'Carmen', 'Teresa', 'Lucía', 'Elena', 'Marta', 'Laura'].includes(firstName);
    const genderStr = isFemale ? 'female' : 'male';
    // Fetching from a placeholder service that allows keyword filtering.
    // We use 'african,portrait' to ensure the vast majority of generated faces map to Black/African individuals.
    const uniqueLock = id + (isFemale ? 1000 : 2000) + Math.floor(Math.random() * 100);
    const photoUrl = `https://loremflickr.com/150/150/african,portrait/?lock=${uniqueLock}`;

    const performanceRating = (Math.random() * 4 + 6).toFixed(1); // Random rating between 6.0 and 10.0
    const observations = "";

    // Generate Previous Assignments
    const previousAssignmentsCount = Math.floor(Math.random() * 3); // 0 to 2 previous schools
    const previousAssignments = [];
    let lastEndDate = new Date(hireDate);

    for (let i = 0; i < previousAssignmentsCount; i++) {
        const prevSchool = schools[Math.floor(Math.random() * schools.length)];
        const durationYears = Math.floor(Math.random() * 5) + 1;
        const endDate = new Date(lastEndDate);
        endDate.setFullYear(endDate.getFullYear() - Math.floor(Math.random() * 2)); // Up to 2 years gap
        const startDate = new Date(endDate);
        startDate.setFullYear(startDate.getFullYear() - durationYears);

        previousAssignments.push({
            schoolName: prevSchool.name,
            durationYears,
            startDate: startDate.toISOString().split('T')[0],
            endDate: endDate.toISOString().split('T')[0]
        });

        lastEndDate = startDate;
    }

    return {
        id: `DOC-${String(id).padStart(3, '0')}`,
        dip: `DIP-${String(dip).padStart(6, '0')}`,
        firstName,
        lastName,
        phone,
        email,
        schoolId: school.id,
        specialization,
        level: school.level,
        status,
        contractType,
        hireDate,
        birthDate,
        photoUrl,
        performanceRating: Number(performanceRating),
        observations,
        previousAssignments
    };
};

const generateStaff = (id, dip) => {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)] + ' ' + lastNames[Math.floor(Math.random() * lastNames.length)];

    // Pick a random school
    const school = schools[Math.floor(Math.random() * schools.length)];

    const role = staffRoles[Math.floor(Math.random() * staffRoles.length)];
    const status = teacherStatuses[Math.floor(Math.random() * teacherStatuses.length)];
    const hireDate = getRandomDate(2010, 2025);

    const phone = `+240 222 ${Math.floor(100000 + Math.random() * 900000)}`;
    const emailDomain = 'edu.gq';
    const emailName = `${firstName.toLowerCase()}.${lastName.split(' ')[0].toLowerCase()}`;
    const email = `${emailName}@${emailDomain}`;

    return {
        id: `ADM-${String(id).padStart(3, '0')}`,
        dip: `DIP-${String(dip).padStart(6, '0')}`,
        firstName,
        lastName,
        phone,
        email,
        schoolId: school.id,
        role,
        status,
        hireDate
    };
};

const teachers = [];
for (let i = 1; i <= 100; i++) {
    teachers.push(generateTeacher(i, 800000 + i));
}

const staff = [];
for (let i = 1; i <= 100; i++) {
    staff.push(generateStaff(i, 900000 + i));
}

// Generate TS file content
const fileContent = `import { Teacher, Staff } from '../types';\n\nexport const MOCK_TEACHERS: Teacher[] = ${JSON.stringify(teachers, null, 2)};\n\nexport const MOCK_STAFF: Staff[] = ${JSON.stringify(staff, null, 2)};\n`;

fs.writeFileSync(path.join(__dirname, 'src/renderer/mockDataTeachers.ts'), fileContent);
console.log('Generated 100 teachers and 100 staff successfully in src/renderer/mockDataTeachers.ts!');
