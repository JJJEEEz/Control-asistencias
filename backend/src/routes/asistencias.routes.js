const express = require('express');
const router = express.Router();
const asistenciasController = require('../controllers/asistencias.controller');

router.get('/hoy', asistenciasController.getAsistenciasHoy);
router.post('/entrada', asistenciasController.registrarEntrada);
router.post('/salida', asistenciasController.registrarSalida);

module.exports = router;
