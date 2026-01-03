const express = require('express');
const router = express.Router();
const db = require('../db');
const { client } = require('../whatsappClient');

// Enviar mensaje individual
router.post('/individual', async (req, res) => {
  const { alumno_id, contenido } = req.body;

  const alumno = await db.query(
    'SELECT * FROM alumnos WHERE id = $1',
    [alumno_id]
  );

  if (alumno.rows.length === 0) {
    return res.status(404).json({ error: 'Alumno no encontrado' });
  }

  const telefono = alumno.rows[0].telefono;
  const chatId = `${telefono}@c.us`;

  await client.sendMessage(chatId, contenido);

  await db.query(
    'INSERT INTO mensajes_enviados (contenido, alumno_id) VALUES ($1, $2)',
    [contenido, alumno_id]
  );

  res.json({ mensaje: 'Mensaje enviado' });
});

// Enviar mensaje masivo por curso
router.post('/curso', async (req, res) => {
  const { curso_id, contenido } = req.body;

  const alumnos = await db.query(
    'SELECT telefono FROM alumnos WHERE curso_id = $1',
    [curso_id]
  );

  for (const alumno of alumnos.rows) {
    const chatId = `${alumno.telefono}@c.us`;
    await client.sendMessage(chatId, contenido);
  }

  await db.query(
    'INSERT INTO mensajes_enviados (contenido, curso_id) VALUES ($1, $2)',
    [contenido, curso_id]
  );

  res.json({ mensaje: 'Mensaje masivo enviado' });
});

// Historial de mensajes enviados
router.get('/enviados', async (req, res) => {
  const result = await db.query(
    'SELECT * FROM mensajes_enviados ORDER BY fecha_envio DESC'
  );
  res.json(result.rows);
});

// Obtener mensajes recibidos (Inbox)
router.get('/recibidos', async (req, res) => {
  try {
    const result = await db.query(
      'SELECT * FROM mensajes_recibidos ORDER BY fecha_recepcion DESC'
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener mensajes recibidos:', error);
    res.status(500).json({ error: 'Error al obtener mensajes recibidos' });
  }
});


module.exports = router;
