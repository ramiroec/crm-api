const express = require('express');
const router = express.Router();
const db = require('../db');

// Obtener todos los cursos
router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM cursos ORDER BY id');
  res.json(result.rows);
});

// Crear un curso
router.post('/', async (req, res) => {
  const { nombre } = req.body;

  if (!nombre) {
    return res.status(400).json({ error: 'El nombre es obligatorio' });
  }

  const result = await db.query(
    'INSERT INTO cursos (nombre) VALUES ($1) RETURNING *',
    [nombre]
  );

  res.json(result.rows[0]);
});

module.exports = router;
