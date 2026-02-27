const { execSync } = require('child_process');
try {
    execSync('npx tsc --noEmit', { stdio: 'pipe' });
    console.log("No errors");
} catch (e) {
    require('fs').writeFileSync('clean-errors.txt', e.stdout.toString(), 'utf8');
}
