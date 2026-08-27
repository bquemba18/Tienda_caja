const express = require('express');
const cors = require('cors');
const db = require('./database/db');
const fs = require('fs');
const path = require('path');
const productos = require('./routes/productos');
const categorias = require('./routes/categorias');
const pedidos = require('./routes/pedidos');

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());
app.use(express.static('public'));

const schema = fs.readFileSync(path.join(__dirname, 'database','schema.sql'),'utf-8');
db.exec(schema);

app.use('/api', productos);
app.use('/api', categorias);
app.use('/api', pedidos);

app.listen(port, () => {
    console.log(`example app listening on port ${port}`)
})