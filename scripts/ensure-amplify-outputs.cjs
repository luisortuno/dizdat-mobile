// Creates an empty amplify_outputs.json so the app builds before the backend
// is deployed. `npx ampx sandbox` overwrites it with the real configuration.
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'amplify_outputs.json');
if (!fs.existsSync(file)) {
  fs.writeFileSync(file, '{}\n');
  console.log('Created empty amplify_outputs.json (demo mode until the backend is deployed).');
}
