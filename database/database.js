const { Sequelize} = require(sequelize)
const path = require('path');

const sequelize  = new Sequelize(
    {
        dialect: 'sqlite',
        storage: Path2D.join(__dirname, 'database.sqlite')
    }
)

module.exports = sequelize;


