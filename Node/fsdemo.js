const fs = require('node:fs');

fs.readFile('demo2.txt', 'utf8', (err, data) => {
    if(err) {
        console.log('Unable to read file', err);
        return;
    }
    console.log('File Content: ', data);
})

