const { Datatypes } = require('sequelize')
const sequelize = require('../database/database')

const tipo_carro = sequelize.define('cars',
{
    id: {
        type: Datatypes.INTEGER,
        primaryKey: true,
        autoincrement:true
    },
    nome: {
        type: DataTypes.STRING,
        allowfull: false
    },
},
{
    tableName: 'cars',
    timestamps: false
}
)

module.exports = tipos_carro