// Remonte le crabe dans la couverture pour que le chiffre ne le cache pas.
const fs = require('fs');
const path = require('path');
const b64 = fs.readFileSync(path.join(__dirname, 'migration.jpg')).toString('base64');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient></defs>
<rect width="1080" height="1350" fill="#000"/>
<image href="data:image/jpeg;base64,${b64}" x="0" y="-500" width="1080" height="1439"/>
<rect x="0" y="400" width="1080" height="545" fill="url(#g)"/>
<rect x="0" y="939" width="1080" height="411" fill="#000"/>
</svg>`;
fs.writeFileSync(path.join(__dirname, 'couverture.svg'), svg);
