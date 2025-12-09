import fs from 'fs';

try {
    const rawData = fs.readFileSync('public/project.json', 'utf8');
    const data = JSON.parse(rawData);

    console.log('--- Searching for Page Objects ---');

    function search(obj, path = '') {
        if (!obj || typeof obj !== 'object') return;

        if (obj.name && (obj.name.toLowerCase().includes('page') || obj.name.toLowerCase().includes('slide'))) {
            console.log(`Found: ${obj.name} at ${path}`);
            if (obj.material) console.log(`  Material: ${obj.material}`);
        }

        Object.keys(obj).forEach(key => {
            search(obj[key], `${path}.${key}`);
        });
    }

    if (data.scene) search(data.scene, 'scene');
    else search(data, 'root');

} catch (err) {
    console.error('Error:', err.message);
}
