const { DataTypes } = require('sequelize'); // Corrigido 'Datatypes' para 'DataTypes'

module.exports = (sequelize) => { // Exporta uma função que recebe a instância do sequelize
    const Car = sequelize.define('Car', // Nome do Model em Singular
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true // Corrigido 'autoincrement' para 'autoIncrement'
            },
            nome: {
                type: DataTypes.STRING,
                allowNull: false // Corrigido 'allowfull' para 'allowNull'
            },
            cv: {
                type: DataTypes.INTEGER,
                defaultValue: 200 // Corrigido 'deFualtValue' para 'defaultValue'
            },
            id_tipo: {
                type: DataTypes.INTEGER,
                allowNull: false
            }
        },
        {
            tableName: 'cars', // Nome da tabela no banco
            timestamps: false
        }
    );

    return Car;
};