const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener alumnos (opcionalmente por curso)
router.get('/', async (req, res) => {
  const { curso_id } = req.query;

  let query = 'SELECT * FROM alumnos';
  let params = [];

  if (curso_id) {
    query += ' WHERE curso_id = $1';
    params.push(curso_id);
  }

  const result = await db.query(query, params);
  res.json(result.rows);
});

// Crear alumno
router.post('/', async (req, res) => {
  const { nombre, telefono, curso_id } = req.body;

  if (!nombre || !telefono) {
    return res.status(400).json({ error: 'Faltan datos' });
  }

  const result = await db.query(
    'INSERT INTO alumnos (nombre, telefono, curso_id) VALUES ($1, $2, $3) RETURNING *',
    [nombre, telefono, curso_id]
  );

  res.json(result.rows[0]);
});

module.exports = router;
