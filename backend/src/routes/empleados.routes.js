const express = require('express');
const router = express.Router();
const empleadosController = require('../controllers/empleados.controller');

router.get('/', empleadosController.getEmpleados);

module.exports = router;
