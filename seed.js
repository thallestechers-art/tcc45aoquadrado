const sequelize = require('./database/database');
const Clientes = require('./models/client');

async function seed() {
  await sequelize.sync({ force: true });

  await Clientes.bulkCreate([
    { cpf: "00011122233", nome: "João Silva", condicaoFinanceira: 80 },
    { cpf: "98765432100", nome: "Maria Souza", condicaoFinanceira: 100 },
    { cpf: "12312312312", nome: "Carlos Lima", condicaoFinanceira: 60 }
  ]);

  console.log("Clientes criados no banco ✅");
  process.exit();
}

seed();
