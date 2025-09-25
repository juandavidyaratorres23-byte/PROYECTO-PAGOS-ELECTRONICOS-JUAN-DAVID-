const Servicio = require('../models/servicio.model');

exports.crearServicio = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    const servicio = await Servicio.create({ nombre, descripcion });
    res.status(201).json(servicio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.listarServicios = async (req, res) => {
  try {
    const servicios = await Servicio.findAll();
    res.json(servicios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.obtenerServicio = async (req, res) => {
  try {
    const servicio = await Servicio.findByPk(req.params.id);
    if (!servicio) return res.status(404).json({ message: 'Servicio no encontrado' });
    res.json(servicio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.actualizarServicio = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    const servicio = await Servicio.findByPk(req.params.id);
    if (!servicio) return res.status(404).json({ message: 'Servicio no encontrado' });

    servicio.nombre = nombre;
    servicio.descripcion = descripcion;
    await servicio.save();

    res.json(servicio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.eliminarServicio = async (req, res) => {
  try {
    const servicio = await Servicio.findByPk(req.params.id);
    if (!servicio) return res.status(404).json({ message: 'Servicio no encontrado' });

    await servicio.destroy();
    res.json({ message: 'Servicio eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
