const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('pagos_db', 'root', 'password', {
  host: 'localhost',
  dialect: 'mysql'
});

sequelize.authenticate()
  .then(() => console.log('Conectado a la BD ✅'))
  .catch(err => console.error('Error de conexión:', err));

module.exports = sequelize;
