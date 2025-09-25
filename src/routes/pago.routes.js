const express = require('express');
const router = express.Router();
const pagoController = require('../controllers/pago.controller');

router.post('/', pagoController.crearPago);
router.get('/', pagoController.listarPagos);
router.get('/:id', pagoController.obtenerPago);
router.put('/:id', pagoController.actualizarPago);
router.delete('/:id', pagoController.eliminarPago);

module.exports = router;
