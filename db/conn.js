const { Sequelize } = require('sequelize')

// Banco de dados do Sistema de Compras Interno - Supermercado Otvkoch
const db = new Sequelize('db_login', 'root', 'senai', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})

module.exports = db