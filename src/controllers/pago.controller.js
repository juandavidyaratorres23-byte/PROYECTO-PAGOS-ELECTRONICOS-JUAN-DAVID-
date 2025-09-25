const Pago = require('../models/pago.model');
const Usuario = require('../models/usuario.model');
const Servicio = require('../models/servicio.model');

exports.crearPago = async (req, res) => {
  try {
    const { usuarioId, servicioId, monto } = req.body;
    const pago = await Pago.create({ usuarioId, servicioId, monto });
    res.status(201).json(pago);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listarPagos = async (req, res) => {
  try {
    const pagos = await Pago.findAll({ include: [Usuario, Servicio] });
    res.json(pagos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerPago = async (req, res) => {
  try {
    const pago = await Pago.findByPk(req.params.id, { include: [Usuario, Servicio] });
    if (!pago) return res.status(404).json({ message: 'Pago no encontrado' });
    res.json(pago);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizarPago = async (req, res) => {
  try {
    const { usuarioId, servicioId, monto } = req.body;
    const pago = await Pago.findByPk(req.params.id);
    if (!pago) return res.status(404).json({ message: 'Pago no encontrado' });

    pago.usuarioId = usuarioId;
    pago.servicioId = servicioId;
    pago.monto = monto;
    await pago.save();

    res.json(pago);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminarPago = async (req, res) => {
  try {
    const pago = await Pago.findByPk(req.params.id);
    if (!pago) return res.status(404).json({ message: 'Pago no encontrado' });

    await pago.destroy();
    res.json({ message: 'Pago eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
