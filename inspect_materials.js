import fs from 'fs';

try {
    const rawData = fs.readFileSync('public/project.json', 'utf8');
    const data = JSON.parse(rawData);

    if (data.scene && data.scene.materials) {
        console.log(`Found ${data.scene.materials.length} materials.`);
        data.scene.materials.forEach((mat, i) => {
            console.log(`Material[${i}]: Name="${mat.name}"`);
            if (mat.map) console.log(`  Map (Texture): ${mat.map}`);
        });
    }

} catch (err) {
    console.error('Error:', err.message);
}
