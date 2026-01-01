/*const express = require('express');
const router = express.Router();
const controlador = require('../controllers/login.controller');

router.post('/', controlador.login);

module.exports = router;
*/
const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcrypt');

router.post('/', (req, res) => {
    const { user, password } = req.body;

    const sql = "SELECT * FROM users WHERE user = ?";
    db.query(sql, [user], (err, results) => {
        if (err) return res.status(500).json({ message: 'Error del servidor' });
        if (results.length === 0)
            return res.status(401).json({ message: 'Usuario no existe' });

        const usuario = results[0];
        const passwordCorrecta = bcrypt.compareSync(password, usuario.password);

        if (!passwordCorrecta) {
            return res.status(401).json({ message: 'Contraseña incorrecta' });
        }

        res.json({ message: 'Login correcto' });
    });
});

module.exports = router;
