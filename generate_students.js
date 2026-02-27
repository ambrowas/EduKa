const fs = require('fs');

const firstNamesM = ['Carlos', 'José', 'Miguel', 'Pedro', 'Felipe', 'Luis', 'Juan', 'Antonio', 'Manuel', 'Francisco', 'David', 'Javier', 'Daniel', 'Alejandro', 'Jesús', 'Mario', 'Sergio', 'Diego', 'Jorge', 'Ángel', 'Rubén', 'Víctor'];
const firstNamesF = ['Ana', 'María', 'Soraya', 'Carmen', 'Teresa', 'Lucía', 'Elena', 'Marta', 'Laura', 'Isabel', 'Paula', 'Sara', 'Rosa', 'Cristina', 'Silvia', 'Alba', 'Nuria', 'Beatriz', 'Berta', 'Raquel', 'Patricia'];
const lastNames = ['Mba', 'Eyang', 'Ondo', 'Nguema', 'Obiang', 'Okomo', 'Edu', 'Mikue', 'Abeso', 'Mangue', 'Oye', 'Envo', 'Bestue', 'Bocari', 'Nchama', 'Ndongo', 'Ndong', 'Nsue', 'Nchama', 'Nkogo', 'Ela', 'Asumu', 'Miko'];

const generateBaseStudents = (count) => {
    const students = [];

    for (let i = 0; i < count; i++) {
        const isMale = Math.random() > 0.5;
        const gender = isMale ? 'M' : 'F';
        const firstName = isMale ? firstNamesM[Math.floor(Math.random() * firstNamesM.length)] : firstNamesF[Math.floor(Math.random() * firstNamesF.length)];
        const lastName1 = lastNames[Math.floor(Math.random() * lastNames.length)];
        const lastName2 = lastNames[Math.floor(Math.random() * lastNames.length)];

        const baseId = `BASE-${String(i + 1).padStart(4, '0')}`;
        const matricula = `MAT-${String(Math.floor(Math.random() * 1000000)).padStart(6, '0')}`;

        // Random portrait (childish if possible, but african portraits are generally fine)
        const uniqueLock = i + (isMale ? 5000 : 8000) + Math.floor(Math.random() * 100);
        const photoUrl = `https://loremflickr.com/150/150/african,portrait,child/?lock=${uniqueLock}`;

        // Base DOB (will be adjusted dynamically by the application based on the assigned grade)
        const currentYear = new Date().getFullYear();
        const baseDobYear = currentYear - (Math.floor(Math.random() * 12) + 6); // 6 to 18 years old roughly
        const dob = `${baseDobYear}-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`;

        students.push({
            baseId,
            firstName,
            lastName1,
            lastName2,
            gender,
            dob,
            matricula,
            photoUrl,
            // These will be overridden dynamically
            id: '',
            grade: '',
            schoolId: ''
        });
    }

    return students;
};

const students = generateBaseStudents(250);
const fileContent = `import { Student } from '../types';\n\n// Base pool of 250 students to be dynamically assigned to schools.\n// Do not use this array directly for rendering lists, use the helper function in the component instead.\nexport const MOCK_STUDENTS_BASE: Student[] = ${JSON.stringify(students, null, 2)};\n`;

fs.writeFileSync('src/renderer/mockDataStudents.ts', fileContent);
console.log('Generated 250 base students successfully in src/renderer/mockDataStudents.ts!');
