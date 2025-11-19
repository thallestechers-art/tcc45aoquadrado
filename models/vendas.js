const { Datatypes } = require('sequelize')
const sequelize = require('../database/database')
const carro = require('./models/cars')

const vendas = sequelize.define('cars',
{
    quantidade: {
        type: Datatypes.INTEGER,
        primaryKey: true,
        autoincrement:true
    },
    cpf_cliente: {
        type: DataTypes.STRING,
        allowfull: false,
        references: {
            
        }
    },
    carro_id: {
        type: DataTypes.INTEGER,
        deFualtValue:1,
        references: {
            model: carro,
            key: 'id'
        }
    },
},
{
    tableName: 'cars',
    timestamps: false
}
)

module.exports = vendas