const express = require('express');
const fs = require('fs');
const app = express();

const version = fs.readFileSync('../VERSION.txt', 'utf8').trim();

app.get('/', (req, res) => res.send('T-Shirt Shop Backend - Version ' + version));
app.listen(3000, () => console.log('Backend running on port 3000'));
