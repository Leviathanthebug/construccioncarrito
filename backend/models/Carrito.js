const { DataTypes } = require('sequelize');
const sequelize = require('../db/connetion');
const Producto = require('./Producto');

const Carrito = sequelize.define('carrito', {
    idcarrito: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    idproducto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: Producto,
            key: 'id'
        }
    },
    totalpagar: {
        type: DataTypes.DOUBLE,
        allowNull: false
    }
}, {
    tableName: 'carrito',
    timestamps: false
});

Producto.hasMany(Carrito, { foreignKey: 'idproducto' });
Carrito.belongsTo(Producto, { foreignKey: 'idproducto' });

module.exports = Carrito;