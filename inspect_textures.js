import fs from 'fs';

try {
    const rawData = fs.readFileSync('public/project.json', 'utf8');
    const data = JSON.parse(rawData);

    if (data.scene && data.scene.textures) {
        console.log(`Found ${data.scene.textures.length} textures.`);
        data.scene.textures.forEach((tex, i) => {
            if (tex.name) {
                console.log(`Texture[${i}]: Name="${tex.name}" ImageUUID=${tex.image}`);
            }
        });
    } else {
        console.log('No textures found.');
    }

} catch (err) {
    console.error('Error:', err.message);
}
