const express = require('express');
const app = express();
const greet = require('./greeting');

app.use(express.json());

app.use('/greet', greet);

app.post('/api/v1/users', (req, res) => {
    console.log(req.body);
    res.json({message:'User created', user: req.body});
});

app.get('/', function(req, res) {
    res.send('Get request received');
});

app.post('/', (req, res) => {
    res.send('Post request received');
});

app.put('/', (req, res) => {
    res.send("Put request received");
});

app.delete('/', (req, res) => {
    res.send('Delete request received');
});

app.all('/any', (req, res) => {
    res.status(404).send('Resource not available');
});

app.listen(9000 , () => {
    console.log("Express server running on port 9000");
});
