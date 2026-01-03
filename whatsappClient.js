// whatsappClient.js
const { Client } = require('whatsapp-web.js');
const QRCode = require('qrcode');
const express = require('express');
const router = express.Router();
const db = require('./db');

const client = new Client({ puppeteer: { headless: true } });

let qrActual = ''; // Guardará el último QR en base64

// Generar QR y guardarlo
client.on('qr', async (qr) => {
  qrActual = await QRCode.toDataURL(qr); // convierte a imagen base64
  console.log('📱 QR generado');
});

client.on('ready', () => {
  console.log('✅ WhatsApp listo');
});

// Guardar mensajes entrantes en DB
client.on('message_create', async (message) => {
  if (message.fromMe) return;
  await db.query(
    'INSERT INTO mensajes_recibidos (telefono_origen, contenido) VALUES ($1, $2)',
    [message.from, message.body]
  );
});

client.initialize();

// Endpoint para obtener QR en base64
router.get('/qr', (req, res) => {
  if (!qrActual) {
    return res.status(404).json({ error: 'QR no generado todavía' });
  }
  res.json({ qr: qrActual });
});

module.exports = { client, router };
