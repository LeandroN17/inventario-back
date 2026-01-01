const mysql = require('mysql2');

const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456789',
    database: 'inventario'
});

conexion.connect(err => {
    if (err) throw err;
    console.log('Base de datos conectada');
});

module.exports = conexion;
