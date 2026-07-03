const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else {
            if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.html')) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk('src').concat(['index.html']);

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    // Replace "Nexus Technologies" first
    content = content.replace(/Nexus Technologies/g, 'Antitude Corporate');
    // Then replace remaining "Nexus"
    content = content.replace(/Nexus/g, 'Antitude');
    
    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated ${file}`);
    }
});
