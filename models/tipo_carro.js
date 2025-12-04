const { DataTypes } = require('sequelize'); // Corrigido 'Datatypes' para 'DataTypes'

module.exports = (sequelize) => { // Exporta uma função que recebe a instância do sequelize
    const TipoCarro = sequelize.define('TipoCarro', // Nome do Model em Singular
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
        },
        {
            tableName: 'tipo_carro', // Corrigido de 'cars' para 'tipo_carro'
            timestamps: false
        }
    );

    return TipoCarro;
};