const express = require('express');
const router = express.Router();

router.get('/', function(req, res) {
    res.send('Bojnour le Monde');
});

router.get('/hola/:name', function(req, res) {
    res.send(`Hola, ${req.params.name}`);
});

// localhost:9000/greet/hi?name=Zubair
router.get('/hi', (req, res) => {
    const {name} = req.query;
    res.send(`Hi, ${name || 'Guest'}`);
});

module.exports= router;