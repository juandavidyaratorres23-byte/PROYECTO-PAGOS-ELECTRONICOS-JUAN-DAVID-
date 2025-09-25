const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./usuario.model');
const Servicio = require('./servicio.model');

const Pago = sequelize.define('Pago', {
  monto: { type: DataTypes.FLOAT, allowNull: false },
  fecha: { type: DataTypes.DATE, defaultValue: DataTypes.NOW }
});

Usuario.hasMany(Pago);
Pago.belongsTo(Usuario);

Servicio.hasMany(Pago);
Pago.belongsTo(Servicio);

module.exports = Pago;
