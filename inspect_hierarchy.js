import fs from 'fs';

try {
    const rawData = fs.readFileSync('public/project.json', 'utf8');
    const data = JSON.parse(rawData);

    function printHierarchy(obj, depth = 0) {
        console.log(`${'  '.repeat(depth)}- Name: "${obj.name}" Type: ${obj.type}`);
        if (obj.children) {
            obj.children.forEach(child => printHierarchy(child, depth + 1));
        }
    }

    if (data.scene && data.scene.object) {
        console.log('--- Scene Hierarchy ---');
        printHierarchy(data.scene.object);
    } else {
        console.log('No scene object found.');
    }

} catch (err) {
    console.error('Error:', err.message);
}
