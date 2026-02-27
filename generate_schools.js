const fs = require('fs');

const biokoNorteNames = [
    "NUESTRA SENORA DEL PILAR", "ANEJA LUTHER KING", "SECCION DELEGADA COLEGIO ESPANOL",
    "ATENEO EDU NDONG", "COLEGIO CLARET", "SANTA TERESITA", "COLEGIO FRANCES",
    "EL BUEN PASTOR", "COLEGIO TURCO", "DOCE DE OCTUBRE", "AMA BILINGUE",
    "BIOKO NORTE E", "WAISO IPOLA", "MARIA CANO", "HEROE LUBA", "SANTA BIBIANA",
    "ADVENTISTA REY MALABO", "CANIGE"
];

const litoralNames = [
    "Colegio Español de Bata", "Colegio Nacional Enrique Nvó Okenve", "SOS Primary & Secondary School Bata",
    "Colegio Privado La Margarita", "Colegio Privado La Esperanza", "Colegio Privado Prodamba",
    "Colegio Privado Siglo XXI", "Colegio Privado Nuestra Señora de Socorro", "Colegio Privado Nuestra Señora del Carmen",
    "Colegio Privado Bondad de Cristo", "Colegio Privado Santa Isabel de Hungría", "Colegio Privado Obrero por Piedra Viva",
    "Colegio Privado Comao", "Colegio Privado Lalizet", "Colegio Privado Padre Luis Monti",
    "Colegio Privado Renacimiento Mamá Joaquina", "Colegio Privado San Agustín", "Colegio Privado Totus Dei",
    "Colegio Privado Angelitos de Bata", "Colegio Privado Mefisa II", "Colegio Escolapios (San José de Calasanz)",
    "Colegio Bisila", "Colegio Santo Ángel", "Colegio Padre Monti", "Colegio Carmen Sayés"
];

const genericNames = [
    "Escuela Pública Unida", "Colegio San Juan", "Instituto Técnico Moderno", "Colegio Nueva Era",
    "Escuela Primaria Central", "Instituto Secundaria del Este", "Colegio Internacional",
    "Escuela de Artes Populares", "Colegio Científico", "Instituto de Formación"
];

const annobonNames = [
    "Colegio Annobón Sur", "Instituto Palé", "Escuela Provincial de Annobón"
];

const districts = [
    { name: 'Bioko Norte', lat: 3.75, lng: 8.78, jitter: 0.05 },
    { name: 'Litoral', lat: 1.85, lng: 9.77, jitter: 0.1 },
    { name: 'Kie-Ntem', lat: 2.15, lng: 11.33, jitter: 0.1 },
    { name: 'Wele-Nzas', lat: 1.62, lng: 11.31, jitter: 0.1 },
    { name: 'Centro Sur', lat: 1.44, lng: 10.56, jitter: 0.1 },
    { name: 'Bioko Sur', lat: 3.45, lng: 8.55, jitter: 0.05 },
    { name: 'Annobón', lat: -1.428, lng: 5.628, jitter: 0.01 }
];

const levels = ['Infantil', 'Primaria', 'ESBA', 'Bachillerato', 'Profesional'];
const statuses = ['active', 'alert', 'offline'];
const firstNames = ['Carlos', 'Ana', 'María', 'José', 'Miguel', 'Soraya', 'Pedro', 'Felipe', 'Luis', 'Carmen', 'Teresa', 'Juan'];
const lastNames = ['Mba', 'Eyang', 'Ondo', 'Nguema', 'Obiang', 'Okomo', 'Edu', 'Mikue', 'Abeso', 'Mangue', 'Oye', 'Envo', 'Bestue', 'Bocari'];

const toTitleCase = (str) => {
    return str.toLowerCase().split(' ').map(word => {
        if (word.length === 0) return word;
        return word.charAt(0).toUpperCase() + word.slice(1);
    }).join(' ');
};

const generateSchool = (id, rawName, districtInfo) => {
    const level = levels[Math.floor(Math.random() * levels.length)];
    const statusRnd = Math.random();
    let status = 'active';
    if (statusRnd > 0.8) status = 'alert';
    else if (statusRnd > 0.9) status = 'offline';

    const lat = districtInfo.lat + (Math.random() * districtInfo.jitter * 2 - districtInfo.jitter);
    const lng = districtInfo.lng + (Math.random() * districtInfo.jitter * 2 - districtInfo.jitter);

    const directorName = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
    const studentsCount = Math.floor(Math.random() * 1500) + 100;

    const name = toTitleCase(rawName);

    // Generate specific district code
    const districtCodes = {
        'Bioko Norte': 'BN', 'Litoral': 'LT', 'Kie-Ntem': 'KN', 'Wele-Nzas': 'WN', 'Centro Sur': 'CS', 'Bioko Sur': 'BS', 'Annobón': 'AN'
    };
    const codePrefix = districtCodes[districtInfo.name] || 'OT';
    const numStr = String(id).split('-')[1] || String(Math.floor(Math.random() * 99)).padStart(2, '0');
    const levelCode = level.substring(0, 2).toUpperCase();
    const code = `${codePrefix}${numStr}${levelCode}`; // e.g. BN01PR

    // Generate phone and email
    const phone = `+240 222 ${Math.floor(100000 + Math.random() * 900000)}`;
    const emailDomain = 'edu.gq';
    const emailName = name.split(' ').map(w => w.toLowerCase().replace(/[^a-z]/g, '')).filter(w => w).slice(0, 2).join('.');
    const email = `contacto.${emailName}@${emailDomain}`;

    // Generate demographics and staff details
    const teachersCount = Math.max(5, Math.floor(studentsCount / (15 + Math.random() * 15)));
    const adminStaffCount = Math.max(2, Math.floor(teachersCount / 5) + Math.floor(Math.random() * 3));
    const boysRatio = 0.45 + (Math.random() * 0.1); // 45% to 55% boys
    const boysCount = Math.floor(studentsCount * boysRatio);
    const girlsCount = studentsCount - boysCount;

    const performanceRating = (Math.random() * 4 + 6).toFixed(1); // 6.0 to 10.0

    return {
        id: `SCH-${id}`,
        name,
        district: districtInfo.name,
        level,
        lat: Number(lat.toFixed(4)),
        lng: Number(lng.toFixed(4)),
        studentsCount,
        directorName,
        status,
        code,
        phone,
        email,
        teachersCount,
        adminStaffCount,
        boysCount,
        girlsCount,
        performanceRating: Number(performanceRating)
    };
};

const schools = [];
let idCounter = 1;

// 1. Bioko Norte (18 schools)
const biokoInfo = districts.find(d => d.name === 'Bioko Norte');
biokoNorteNames.forEach(name => {
    schools.push(generateSchool(`BN-${String(idCounter).padStart(3, '0')}`, name, biokoInfo));
    idCounter++;
});

// 2. Litoral (25 schools)
const litoralInfo = districts.find(d => d.name === 'Litoral');
litoralNames.forEach(name => {
    schools.push(generateSchool(`LIT-${String(idCounter).padStart(3, '0')}`, name, litoralInfo));
    idCounter++;
});

// 3. Annobón (3 schools)
const annobonInfo = districts.find(d => d.name === 'Annobón');
annobonNames.forEach(name => {
    schools.push(generateSchool(`AN-${String(idCounter).padStart(3, '0')}`, name, annobonInfo));
    idCounter++;
});

// 4. Fill the rest up to 100 (54 schools)
const remainingCount = 100 - schools.length;
for (let i = 0; i < remainingCount; i++) {
    // Excluding Annobon from the random generator so we only have 3 exactly there
    const mainlandDistricts = districts.filter(d => d.name !== 'Annobón');
    const distRnd = Math.floor(Math.random() * mainlandDistricts.length);
    const dInfo = mainlandDistricts[distRnd];
    const genericBase = genericNames[Math.floor(Math.random() * genericNames.length)];
    const name = `${genericBase} ${i + 1}`;
    schools.push(generateSchool(`OTH-${String(idCounter).padStart(3, '0')}`, name, dInfo));
    idCounter++;
}

// Generate TS file content
const fileContent = `import { SchoolGeoData } from '../types';\n\nexport const MOCK_SCHOOLS: SchoolGeoData[] = ${JSON.stringify(schools, null, 2)};\n`;

fs.writeFileSync('src/renderer/mockDataSchools.ts', fileContent);
console.log('Generated 100 schools successfully in src/renderer/mockDataSchools.ts!');
