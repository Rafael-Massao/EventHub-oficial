const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Evento = sequelize.define('Evento', {
    idarquivo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nomeArquivo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    tipoArquivo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    tamanhoArquivo: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    usuario_idusuario: {
        type: DataTypes.INTEGER,
        allowNull: false // Voltando a ser obrigatório conforme o banco original
    }
}, {
    tableName: 'arquivo', 
    timestamps: false     
});

module.exports = Evento;