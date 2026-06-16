const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
    idusuario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: true // Pode ser null ou opcional no teste
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    senha_hash: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'usuario', 
    timestamps: false     
});

module.exports = Usuario;