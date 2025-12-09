import fs from 'fs';

try {
    const rawData = fs.readFileSync('public/project.json', 'utf8');
    const data = JSON.parse(rawData);

    if (data.scene) {
        console.log('Scene Keys:', Object.keys(data.scene));
        if (data.scene.object) {
            console.log('Scene.Object Keys:', Object.keys(data.scene.object));
            if (data.scene.object.children) {
                console.log(`Scene.Object has ${data.scene.object.children.length} children.`);
            }
        }
    }

} catch (err) {
    console.error('Error:', err.message);
}
