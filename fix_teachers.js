const fs = require('fs');
let content = fs.readFileSync('src/renderer/mockDataTeachers.ts', 'utf8');
content = content.replace(/"Secundaria"/g, '"ESBA"');
content = content.replace(/'Secundaria'/g, "'ESBA'");
fs.writeFileSync('src/renderer/mockDataTeachers.ts', content);
console.log('Fixed Secundaria -> ESBA');
