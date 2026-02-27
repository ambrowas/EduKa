import { Complaint } from './types';

export const MOCK_COMPLAINTS: Complaint[] = [
    {
        "id": "EXP-2026-0015",
        "type": "Acoso o Bullying",
        "schoolId": "SCH-LIT-031",
        "district": "Litoral",
        "date": "2026-02-21T02:52:39.169Z",
        "description": "Existe una banda operando fuera del colegio extorsionando a los niños.",
        "isAnonymous": false,
        "reporterContact": "contacto15@ejemplo.gq",
        "status": "Nueva",
        "priority": "Alta"
    },
    {
        "id": "EXP-2026-0017",
        "type": "Infraestructura",
        "schoolId": "SCH-BN-003",
        "district": "Bioko Norte",
        "date": "2026-02-21T02:52:39.169Z",
        "description": "No hay agua corriente en los lavabos desde hace 3 semanas.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Media"
    },
    {
        "id": "EXP-2026-0036",
        "type": "Fraude Académico",
        "schoolId": "SCH-OTH-056",
        "district": "Kie-Ntem",
        "date": "2026-02-21T02:52:39.169Z",
        "description": "El profesor de matemáticas aprueba a alumnos que no asisten a clase.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Media"
    },
    {
        "id": "EXP-2026-0045",
        "type": "Fraude Académico",
        "schoolId": "SCH-LIT-020",
        "district": "Litoral",
        "date": "2026-02-21T02:52:39.169Z",
        "description": "Alteración de actas en el trimestre pasado.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Alta"
    },
    {
        "id": "EXP-2026-0032",
        "type": "Acoso o Bullying",
        "schoolId": "SCH-BN-004",
        "district": "Bioko Norte",
        "date": "2026-02-20T02:52:39.169Z",
        "description": "Comportamiento inapropiado por parte de un docente hacia las alumnas.",
        "isAnonymous": false,
        "reporterContact": "contacto32@ejemplo.gq",
        "status": "Desestimada",
        "priority": "Alta"
    },
    {
        "id": "EXP-2026-0013",
        "type": "Infraestructura",
        "schoolId": "SCH-OTH-087",
        "district": "Centro Sur",
        "date": "2026-02-18T02:52:39.169Z",
        "description": "El techo del aula de 3º Infantil está a punto de colapsar.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Baja"
    },
    {
        "id": "EXP-2026-0040",
        "type": "Infraestructura",
        "schoolId": "SCH-OTH-070",
        "district": "Bioko Norte",
        "date": "2026-02-18T02:52:39.169Z",
        "description": "No hay agua corriente en los lavabos desde hace 3 semanas.",
        "isAnonymous": false,
        "reporterContact": "contacto40@ejemplo.gq",
        "status": "En Investigación",
        "priority": "Alta",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0039",
        "type": "Sugerencia General",
        "district": "Nacional",
        "date": "2026-02-17T02:52:39.169Z",
        "description": "Deberían implementar un programa de comedor escolar.",
        "isAnonymous": true,
        "status": "Resuelta",
        "priority": "Media",
        "internalNotes": [
            "Se tomó acción disciplinaria."
        ]
    },
    {
        "id": "EXP-2026-0044",
        "type": "Infraestructura",
        "schoolId": "SCH-AN-046",
        "district": "Annobón",
        "date": "2026-02-15T02:52:39.169Z",
        "description": "Faltan pupitres y los niños se sientan en el suelo.",
        "isAnonymous": true,
        "status": "Resuelta",
        "priority": "Media",
        "internalNotes": [
            "Se tomó acción disciplinaria."
        ]
    },
    {
        "id": "EXP-2026-0035",
        "type": "Infraestructura",
        "schoolId": "SCH-OTH-070",
        "district": "Bioko Norte",
        "date": "2026-02-13T02:52:39.169Z",
        "description": "El techo del aula de 1º Primaria está a punto de colapsar.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Baja"
    },
    {
        "id": "EXP-2026-0043",
        "type": "Fraude Académico",
        "schoolId": "SCH-OTH-094",
        "district": "Litoral",
        "date": "2026-02-11T02:52:39.169Z",
        "description": "El profesor de matemáticas aprueba a alumnos que no asisten a clase.",
        "isAnonymous": false,
        "reporterContact": "contacto43@ejemplo.gq",
        "status": "En Investigación",
        "priority": "Alta",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0014",
        "type": "Acoso o Bullying",
        "schoolId": "SCH-OTH-063",
        "district": "Kie-Ntem",
        "date": "2026-02-10T02:52:39.169Z",
        "description": "Comportamiento inapropiado por parte de un docente hacia las alumnas.",
        "isAnonymous": false,
        "reporterContact": "contacto14@ejemplo.gq",
        "status": "Nueva",
        "priority": "Alta"
    },
    {
        "id": "EXP-2026-0027",
        "type": "Acoso o Bullying",
        "schoolId": "SCH-LIT-037",
        "district": "Litoral",
        "date": "2026-02-08T02:52:39.169Z",
        "description": "Un grupo de alumnos de 3º Infantil acosa constantemente a compañeros menores.",
        "isAnonymous": true,
        "status": "Desestimada",
        "priority": "Alta"
    },
    {
        "id": "EXP-2026-0034",
        "type": "Corrupción",
        "schoolId": "SCH-OTH-080",
        "district": "Bioko Norte",
        "date": "2026-02-08T02:52:39.169Z",
        "description": "Desvío de material escolar proporcionado por el ministerio.",
        "isAnonymous": true,
        "status": "En Investigación",
        "priority": "Alta",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0018",
        "type": "Sugerencia General",
        "district": "Nacional",
        "date": "2026-02-07T02:52:39.169Z",
        "description": "Sugerimos crear un equipo de fútbol del distrito.",
        "isAnonymous": false,
        "reporterContact": "contacto18@ejemplo.gq",
        "status": "En Investigación",
        "priority": "Alta",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0028",
        "type": "Corrupción",
        "schoolId": "SCH-OTH-050",
        "district": "Wele-Nzas",
        "date": "2026-02-07T02:52:39.169Z",
        "description": "Desvío de material escolar proporcionado por el ministerio.",
        "isAnonymous": true,
        "status": "Resuelta",
        "priority": "Alta",
        "internalNotes": [
            "Se tomó acción disciplinaria."
        ]
    },
    {
        "id": "EXP-2026-0025",
        "type": "Corrupción",
        "schoolId": "SCH-BN-013",
        "district": "Bioko Norte",
        "date": "2026-02-05T02:52:39.169Z",
        "description": "Matriculaciones fantasma para cobrar subvenciones.",
        "isAnonymous": true,
        "status": "Resuelta",
        "priority": "Alta",
        "internalNotes": [
            "Se tomó acción disciplinaria."
        ]
    },
    {
        "id": "EXP-2026-0002",
        "type": "Fraude Académico",
        "schoolId": "SCH-BN-015",
        "district": "Bioko Norte",
        "date": "2026-02-04T02:52:39.168Z",
        "description": "Se sospecha que hay venta de notas en el curso de 1º Primaria.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Baja"
    },
    {
        "id": "EXP-2026-0021",
        "type": "Sugerencia General",
        "schoolId": "SCH-OTH-099",
        "district": "Centro Sur",
        "date": "2026-02-03T02:52:39.169Z",
        "description": "Sugerimos crear un equipo de fútbol del distrito.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Media"
    },
    {
        "id": "EXP-2026-0042",
        "type": "Fraude Académico",
        "district": "Nacional",
        "date": "2026-02-03T02:52:39.169Z",
        "description": "El profesor de matemáticas aprueba a alumnos que no asisten a clase.",
        "isAnonymous": true,
        "status": "En Investigación",
        "priority": "Alta",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0005",
        "type": "Infraestructura",
        "schoolId": "SCH-OTH-082",
        "district": "Bioko Norte",
        "date": "2026-02-02T02:52:39.168Z",
        "description": "No hay agua corriente en los lavabos desde hace 3 semanas.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Media"
    },
    {
        "id": "EXP-2026-0019",
        "type": "Sugerencia General",
        "schoolId": "SCH-AN-044",
        "district": "Annobón",
        "date": "2026-02-01T02:52:39.169Z",
        "description": "Sería bueno tener clases de refuerzo por las tardes.",
        "isAnonymous": false,
        "reporterContact": "contacto19@ejemplo.gq",
        "status": "Nueva",
        "priority": "Alta"
    },
    {
        "id": "EXP-2026-0001",
        "type": "Infraestructura",
        "schoolId": "SCH-OTH-064",
        "district": "Bioko Norte",
        "date": "2026-02-01T02:52:39.147Z",
        "description": "No hay agua corriente en los lavabos desde hace 3 semanas.",
        "isAnonymous": false,
        "reporterContact": "contacto1@ejemplo.gq",
        "status": "En Investigación",
        "priority": "Media",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0022",
        "type": "Fraude Académico",
        "schoolId": "SCH-OTH-054",
        "district": "Bioko Sur",
        "date": "2026-01-31T02:52:39.169Z",
        "description": "Alteración de actas en el trimestre pasado.",
        "isAnonymous": true,
        "status": "Desestimada",
        "priority": "Media"
    },
    {
        "id": "EXP-2026-0003",
        "type": "Infraestructura",
        "schoolId": "SCH-LIT-039",
        "district": "Litoral",
        "date": "2026-01-25T02:52:39.168Z",
        "description": "El techo del aula de 1º Bachillerato está a punto de colapsar.",
        "isAnonymous": true,
        "status": "Desestimada",
        "priority": "Alta"
    },
    {
        "id": "EXP-2026-0023",
        "type": "Fraude Académico",
        "schoolId": "SCH-OTH-068",
        "district": "Kie-Ntem",
        "date": "2026-01-23T02:52:39.169Z",
        "description": "Se sospecha que hay venta de notas en el curso de 1º Bachillerato.",
        "isAnonymous": true,
        "status": "Resuelta",
        "priority": "Baja",
        "internalNotes": [
            "Se tomó acción disciplinaria."
        ]
    },
    {
        "id": "EXP-2026-0033",
        "type": "Infraestructura",
        "schoolId": "SCH-OTH-099",
        "district": "Centro Sur",
        "date": "2026-01-21T02:52:39.169Z",
        "description": "El techo del aula de 2º ESBA está a punto de colapsar.",
        "isAnonymous": true,
        "status": "En Investigación",
        "priority": "Baja",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0041",
        "type": "Acoso o Bullying",
        "district": "Nacional",
        "date": "2026-01-21T02:52:39.169Z",
        "description": "Un grupo de alumnos de 1º Bachillerato acosa constantemente a compañeros menores.",
        "isAnonymous": true,
        "status": "En Investigación",
        "priority": "Alta",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0006",
        "type": "Fraude Académico",
        "schoolId": "SCH-AN-046",
        "district": "Annobón",
        "date": "2026-01-20T02:52:39.168Z",
        "description": "El profesor de matemáticas aprueba a alumnos que no asisten a clase.",
        "isAnonymous": true,
        "status": "En Investigación",
        "priority": "Media",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0011",
        "type": "Sugerencia General",
        "schoolId": "SCH-BN-012",
        "district": "Bioko Norte",
        "date": "2026-01-19T02:52:39.169Z",
        "description": "Deberían implementar un programa de comedor escolar.",
        "isAnonymous": true,
        "status": "Desestimada",
        "priority": "Baja"
    },
    {
        "id": "EXP-2026-0026",
        "type": "Sugerencia General",
        "schoolId": "SCH-LIT-026",
        "district": "Litoral",
        "date": "2026-01-19T02:52:39.169Z",
        "description": "Sería bueno tener clases de refuerzo por las tardes.",
        "isAnonymous": true,
        "status": "En Investigación",
        "priority": "Media",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0020",
        "type": "Corrupción",
        "schoolId": "SCH-OTH-077",
        "district": "Wele-Nzas",
        "date": "2026-01-18T02:52:39.169Z",
        "description": "Matriculaciones fantasma para cobrar subvenciones.",
        "isAnonymous": false,
        "reporterContact": "contacto20@ejemplo.gq",
        "status": "Desestimada",
        "priority": "Alta"
    },
    {
        "id": "EXP-2026-0004",
        "type": "Fraude Académico",
        "schoolId": "SCH-LIT-039",
        "district": "Litoral",
        "date": "2026-01-18T02:52:39.168Z",
        "description": "El profesor de matemáticas aprueba a alumnos que no asisten a clase.",
        "isAnonymous": true,
        "status": "Resuelta",
        "priority": "Media",
        "internalNotes": [
            "Se tomó acción disciplinaria."
        ]
    },
    {
        "id": "EXP-2026-0012",
        "type": "Corrupción",
        "schoolId": "SCH-OTH-051",
        "district": "Litoral",
        "date": "2026-01-17T02:52:39.169Z",
        "description": "Desvío de material escolar proporcionado por el ministerio.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Alta"
    },
    {
        "id": "EXP-2026-0030",
        "type": "Acoso o Bullying",
        "schoolId": "SCH-OTH-080",
        "district": "Bioko Norte",
        "date": "2026-01-17T02:52:39.169Z",
        "description": "Existe una banda operando fuera del colegio extorsionando a los niños.",
        "isAnonymous": true,
        "status": "Resuelta",
        "priority": "Alta",
        "internalNotes": [
            "Se tomó acción disciplinaria."
        ]
    },
    {
        "id": "EXP-2026-0038",
        "type": "Sugerencia General",
        "schoolId": "SCH-LIT-034",
        "district": "Litoral",
        "date": "2026-01-17T02:52:39.169Z",
        "description": "Deberían implementar un programa de comedor escolar.",
        "isAnonymous": false,
        "reporterContact": "contacto38@ejemplo.gq",
        "status": "Desestimada",
        "priority": "Alta"
    },
    {
        "id": "EXP-2026-0024",
        "type": "Infraestructura",
        "schoolId": "SCH-OTH-081",
        "district": "Centro Sur",
        "date": "2026-01-15T02:52:39.169Z",
        "description": "Faltan pupitres y los niños se sientan en el suelo.",
        "isAnonymous": false,
        "reporterContact": "contacto24@ejemplo.gq",
        "status": "Resuelta",
        "priority": "Alta",
        "internalNotes": [
            "Se tomó acción disciplinaria."
        ]
    },
    {
        "id": "EXP-2026-0007",
        "type": "Infraestructura",
        "schoolId": "SCH-LIT-024",
        "district": "Litoral",
        "date": "2026-01-14T02:52:39.168Z",
        "description": "El techo del aula de 3º Infantil está a punto de colapsar.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Media"
    },
    {
        "id": "EXP-2026-0010",
        "type": "Infraestructura",
        "schoolId": "SCH-LIT-022",
        "district": "Litoral",
        "date": "2026-01-12T02:52:39.169Z",
        "description": "Faltan pupitres y los niños se sientan en el suelo.",
        "isAnonymous": true,
        "status": "Resuelta",
        "priority": "Media",
        "internalNotes": [
            "Se tomó acción disciplinaria."
        ]
    },
    {
        "id": "EXP-2026-0016",
        "type": "Infraestructura",
        "schoolId": "SCH-LIT-035",
        "district": "Litoral",
        "date": "2026-01-09T02:52:39.169Z",
        "description": "El techo del aula de 1º Primaria está a punto de colapsar.",
        "isAnonymous": true,
        "status": "Desestimada",
        "priority": "Media"
    },
    {
        "id": "EXP-2026-0008",
        "type": "Sugerencia General",
        "schoolId": "SCH-OTH-069",
        "district": "Litoral",
        "date": "2026-01-07T02:52:39.168Z",
        "description": "Sería bueno tener clases de refuerzo por las tardes.",
        "isAnonymous": false,
        "reporterContact": "contacto8@ejemplo.gq",
        "status": "Resuelta",
        "priority": "Alta",
        "internalNotes": [
            "Se tomó acción disciplinaria."
        ]
    },
    {
        "id": "EXP-2026-0037",
        "type": "Acoso o Bullying",
        "schoolId": "SCH-OTH-054",
        "district": "Bioko Sur",
        "date": "2026-01-05T02:52:39.169Z",
        "description": "Existe una banda operando fuera del colegio extorsionando a los niños.",
        "isAnonymous": true,
        "status": "En Investigación",
        "priority": "Alta",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0029",
        "type": "Infraestructura",
        "schoolId": "SCH-BN-015",
        "district": "Bioko Norte",
        "date": "2026-01-01T02:52:39.169Z",
        "description": "El techo del aula de 1º Bachillerato está a punto de colapsar.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Media"
    },
    {
        "id": "EXP-2026-0031",
        "type": "Corrupción",
        "schoolId": "SCH-BN-015",
        "district": "Bioko Norte",
        "date": "2026-01-01T02:52:39.169Z",
        "description": "Desvío de material escolar proporcionado por el ministerio.",
        "isAnonymous": true,
        "status": "En Investigación",
        "priority": "Alta",
        "internalNotes": [
            "Inspector enviado al centro el 2/15/2026"
        ]
    },
    {
        "id": "EXP-2026-0009",
        "type": "Acoso o Bullying",
        "schoolId": "SCH-OTH-093",
        "district": "Bioko Norte",
        "date": "2025-12-28T02:52:39.169Z",
        "description": "Comportamiento inapropiado por parte de un docente hacia las alumnas.",
        "isAnonymous": true,
        "status": "Nueva",
        "priority": "Alta"
    }
];
