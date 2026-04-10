const express = require('express');
var app = express();

app.set("view engine", "pug");

app.use(express.urlencoded({extended:true}));

app.get('/', (req, res) => res.render('person'));

app.post('/save', (req, res) => {
    var params = req.body;

    res.render('persresp', {
        name:params.name,
        age:params.age,
        city:params.city
    });
});

module.exports=app;
