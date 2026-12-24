// Recadre booster.jpg sur la tour et le booster (couverture.svg autonome)
const fs = require('fs');
const path = require('path');
const b64 = fs.readFileSync(path.join(__dirname, 'booster.jpg')).toString('base64');
fs.writeFileSync(path.join(__dirname, 'couverture.svg'),
  '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="130 100 960 1200">' +
  '<image width="1920" height="2153" href="data:image/jpeg;base64,' + b64 + '"/></svg>');
