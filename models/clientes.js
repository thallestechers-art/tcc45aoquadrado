const { DataTypes } = require('sequelize');

module.exports = (sequelize) => { 
    const Cliente = sequelize.define('Cliente', {
        cpf: {
            type: DataTypes.STRING,
            primaryKey: true
        },
        nome: {
            type: DataTypes.STRING,
            allowNull: false
        },
        condicaoFinanceira: {
            type: DataTypes.STRING,
            defaultValue: 'Pendente' 
        }
    }, {
        tableName: 'clientes',
        timestamps: false
    });

    return Cliente;
};