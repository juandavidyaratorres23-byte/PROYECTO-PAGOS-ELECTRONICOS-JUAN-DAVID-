const express = require('express');
const router = express.Router();
const servicioController = require('../controllers/servicio.controller');

router.post('/', servicioController.crearServicio);
router.get('/', servicioController.listarServicios);
router.get('/:id', servicioController.obtenerServicio);
router.put('/:id', servicioController.actualizarServicio);
router.delete('/:id', servicioController.eliminarServicio);

module.exports = router;
