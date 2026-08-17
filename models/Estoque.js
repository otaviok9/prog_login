const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Estoque = db.define('Estoque',{
    codEstoque: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    idUsuario:{
        type: DataTypes.INTEGER,
        references:{
            key: 'codUsuario',
            model: 'usuarios'
        },
        allowNull: false
    },
    idProduto:{
        type: DataTypes.INTEGER,
        references:{
            key: 'codProduto',
            model: 'produtos'
        },
        allowNull: false
    },
    qtdeMovimento:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    valorTotal: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false

    },
    data: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        // defaultValue:0.00
    }    
},{
    tableName: 'estoques',
    timestamps: false
})
module.exports = Estoque