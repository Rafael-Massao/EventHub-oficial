require('dotenv').config(); 
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS || null,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'mysql',
        logging: false 
    }
);

const testarConexao = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Conexão com o MySQL realizada com sucesso!');
    } catch (error) {
        console.error('❌ Erro ao conectar ao MySQL:', error.message);
    }
};

testarConexao();

module.exports = sequelize;