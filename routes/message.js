const express = require('express');
const router = express.Router();
const db = require('../conexion');

router.post('/message', (req, res) => {
    const { nombre, contacto, mensaje } = req.body;
    const sql = 'INSERT INTO contacto (nombre, mensaje, contacto) VALUES (?, ?, ?)';
    db.query(sql, [nombre, mensaje, contacto], (err, result) => {
        if (err) {
            console.error('Error al guardar el mensaje:', err);
            return res.status(500).json({ ok: false, error: 'Error al guardar el mensaje' });
        }
        res.status(200).json({ ok: true, id: result.insertId });
    });
});

module.exports = router;