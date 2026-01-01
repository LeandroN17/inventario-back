/*const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const rutasProductos = require('./routes/productos.routes');
app.use('/productos', rutasProductos);

app.listen(3000, () => {
    console.log('Servidor ejecutándose en http://localhost:3000');
});

const rutasLogin = require('./routes/login.routes');
app.use('/login', rutasLogin);*/
const express = require('express');
const cors = require('cors');
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
const rutasProductos = require('./routes/productos.routes');
const rutasLogin = require('./routes/login.routes');

app.use('/productos', rutasProductos);
app.use('/login', rutasLogin);

// Servidor
app.listen(3000, () => {
    console.log('Servidor ejecutándose en http://localhost:3000');
});
