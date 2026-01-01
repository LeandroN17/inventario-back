const conexion = require('../db');

exports.listar = (req, res) => {
    conexion.query('SELECT * FROM productos', (err, datos) => {
        if (err) return res.status(500).send(err);
        res.json(datos);
    });
};

exports.crear = (req, res) => {
    const { nombre, cantidad, precio } = req.body;
    conexion.query(
        'INSERT INTO productos SET ?',
        { nombre, cantidad, precio },
        err => {
            if (err) return res.status(500).send(err);
            res.send('Producto registrado');
        }
    );
};

exports.actualizar = (req, res) => {
    const { id } = req.params;
    const { nombre, cantidad, precio } = req.body;
    conexion.query(
        'UPDATE productos SET nombre=?, cantidad=?, precio=? WHERE id=?',
        [nombre, cantidad, precio, id],
        err => {
            if (err) return res.status(500).send(err);
            res.send('Producto actualizado');
        }
    );
};

exports.eliminar = (req, res) => {
    conexion.query(
        'DELETE FROM productos WHERE id=?',
        [req.params.id],
        err => {
            if (err) return res.status(500).send(err);
            res.send('Producto eliminado');
        }
    );
};
