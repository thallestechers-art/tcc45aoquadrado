const { Datatypes } = require('sequelize')
const sequelize = require('../database/database')

const clientes = sequelize.define('cars',
{
    cpf: {
        type: Datatypes.INTEGER,
        primaryKey: true,
        autoincrement:true
    },
    nome: {
        type: DataTypes.STRING,
        allowfull: false
    },
    condicaoFinanceira: {
        type: DataTypes.INTEGER,
        deFualtValue:100
    },
},
{
    tableName: 'cars',
    timestamps: false
}
)

module.exports = clientes