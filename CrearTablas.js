// CrearTablas.js

const { Client } = require('pg');

// Cadena de conexión a Neon
const client = new Client({
  connectionString:
    'postgresql://neondb_owner:npg_No1T9EQlurih@ep-twilight-resonance-a4b5tbam-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
});

async function crearTablasYDatos() {
  try {
    console.log('🔌 Conectando a la base de datos...');
    await client.connect();

    console.log('🗑️ Eliminando tablas si existen...');
    await client.query(`
      DROP TABLE IF EXISTS mensajes_recibidos;
      DROP TABLE IF EXISTS mensajes_enviados;
      DROP TABLE IF EXISTS alumnos;
      DROP TABLE IF EXISTS cursos;
    `);

    console.log('📚 Creando tabla cursos...');
    await client.query(`
      CREATE TABLE cursos (
        id SERIAL PRIMARY KEY,
        nombre TEXT NOT NULL
      );
    `);

    console.log('👨‍🎓 Creando tabla alumnos...');
    await client.query(`
      CREATE TABLE alumnos (
        id SERIAL PRIMARY KEY,
        nombre TEXT NOT NULL,
        telefono TEXT NOT NULL,
        curso_id INTEGER REFERENCES cursos(id)
      );
    `);

    console.log('✉️ Creando tabla mensajes_enviados...');
    await client.query(`
      CREATE TABLE mensajes_enviados (
        id SERIAL PRIMARY KEY,
        contenido TEXT NOT NULL,
        fecha_envio TIMESTAMP DEFAULT NOW(),
        curso_id INTEGER,
        alumno_id INTEGER
      );
    `);

    console.log('📥 Creando tabla mensajes_recibidos...');
    await client.query(`
      CREATE TABLE mensajes_recibidos (
        id SERIAL PRIMARY KEY,
        telefono_origen TEXT NOT NULL,
        contenido TEXT NOT NULL,
        fecha_recepcion TIMESTAMP DEFAULT NOW()
      );
    `);

    console.log('🧪 Insertando datos de ejemplo...');
    await client.query(`
      INSERT INTO cursos (nombre)
      VALUES
        ('React Básico'),
        ('Node.js API');

      INSERT INTO alumnos (nombre, telefono, curso_id)
      VALUES
        ('Ana Pérez', '5491111111111', 1),
        ('Juan Gómez', '5492222222222', 1),
        ('Lucía Torres', '5493333333333', 2);
    `);

    console.log('✅ Tablas y datos creados correctamente');
  } catch (error) {
    console.error('❌ Error al crear las tablas:', error);
  } finally {
    await client.end();
    console.log('🔒 Conexión cerrada');
  }
}

crearTablasYDatos();
