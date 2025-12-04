const { DataTypes } = require('sequelize'); // Corrigido 'Datatypes' para 'DataTypes'

module.exports = (sequelize) => { // Exporta uma função que recebe a instância do sequelize
    const Venda = sequelize.define('Venda', // Nome do Model em Singular
        {
            // O seu SQL usa (cpf_cliente, carro_id) como PK composta, e 'quantidade' como um campo VARCHAR (3854).
            // No Sequelize, vamos usar 'id' auto-incrementável como PK e manter os campos:
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            quantidade: {
                type: DataTypes.INTEGER, // Geralmente é um número inteiro
                allowNull: false 
            },
            // As chaves estrangeiras 'cpf_cliente' e 'carro_id' serão gerenciadas pelas associações no db.js
            cpf_cliente: {
                type: DataTypes.STRING, 
                allowNull: false
            },
            carro_id: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            valor_total: {
                type: DataTypes.FLOAT,
                allowNull: true, // Adicionei para ter o valor da venda
                defaultValue: 0.0
            }
        },
        {
            tableName: 'vendas', // Corrigido de 'cars' para 'vendas'
            timestamps: false
        }
    );

    return Venda;
};