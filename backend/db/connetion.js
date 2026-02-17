const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    'ecommerce',  
    'root',         
    'basededatos',     
    {
        host: 'localhost',
        port: 3306,
        dialect: 'mysql'
    }
);

sequelize.authenticate()
    .then(() => console.log('Conexión Exitosa'))
    .catch((err) => console.log('Error en conexión BD:', err));

module.exports = sequelize;