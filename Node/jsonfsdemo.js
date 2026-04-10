const fs = require('node:fs');

try {
    const data = fs.readFileSync('person.json');
    const pers = JSON.parse(data);
    console.log(pers);
} catch(err) {
    console.log(err);
}
