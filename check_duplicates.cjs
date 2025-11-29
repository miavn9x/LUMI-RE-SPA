
const fs = require('fs');
const path = require('path');

function getAllFiles(dirPath, arrayOfFiles) {
    const files = fs.readdirSync(dirPath);

    arrayOfFiles = arrayOfFiles || [];

    files.forEach(function (file) {
        if (fs.statSync(dirPath + "/" + file).isDirectory()) {
            arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
        } else {
            if (file.endsWith('.tsx')) {
                arrayOfFiles.push(path.join(dirPath, "/", file));
            }
        }
    });

    return arrayOfFiles;
}

const files = getAllFiles('e:/Download/research-visualization (4)', []);

files.forEach(file => {
    const content = fs.readFileSync(file, 'utf8');
    // Regex to match className="..." or className={`...`} or className='...'
    // This is a simple regex and might miss complex cases or match false positives, but good for a quick check.
    const regex = /className=(?:["']([^"']*)["']|\{`([^`]*)`\}|\{["']([^"']*)["']\})/g;

    let match;
    while ((match = regex.exec(content)) !== null) {
        const classString = match[1] || match[2] || match[3];
        if (!classString) continue;

        const classes = classString.split(/\s+/).filter(c => c.trim() !== '' && !c.includes('${') && !c.includes('?') && !c.includes(':') && !c.includes('`') && !c.includes('\'') && !c.includes('"'));
        const seen = new Set();
        const duplicates = new Set();

        classes.forEach(c => {
            if (seen.has(c)) {
                duplicates.add(c);
            }
            seen.add(c);
        });

        if (duplicates.size > 0) {
            console.log(`File: ${file}`);
            console.log(`Duplicates: ${Array.from(duplicates).join(', ')}`);
            console.log('---');
        }
    }
});
