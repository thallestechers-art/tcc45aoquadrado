const { Datatypes } = require('sequelize')
const sequelize = require('../database/database')

const cars = sequelize.define('cars',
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
    cv: {
        type: DataTypes.INTEGER,
        deFualtValue:200
    },
    id_tipo:{
        type: DataTypes.INTEGER,
        allowNull: false
    }
},
{
    tableName: 'cars',
    timestamps: false
}
)

module.exports = cars