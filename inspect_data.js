import fs from 'fs';

try {
    const rawData = fs.readFileSync('public/project.json', 'utf8');
    const data = JSON.parse(rawData);

    if (data.scene && data.scene.images) {
        console.log(`Total Images: ${data.scene.images.length}`);
        data.scene.images.slice(0, 10).forEach((img, i) => {
            let type = 'Unknown';
            if (img.url) {
                if (img.url.startsWith('data:')) type = 'Base64';
                else if (img.url.startsWith('http')) type = 'External URL';
                else type = 'Relative Path';
            }
            console.log(`Image[${i}]: Name="${img.name}" Type=${type} Length=${img.url ? img.url.length : 0}`);
        });
    } else {
        console.log('No images found in scene.');
    }

} catch (err) {
    console.error('Error:', err.message);
}
