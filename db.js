const sequelize = require('./database/database');

// --- 1. Importa as definições dos modelos ---
// O Sequelize usa a função exportada de cada arquivo para definir o modelo
const CarModel = require('./models/cars');
const ClientModel = require('./models/clientes');
const TipoCarroModel = require('./models/tipo_carro');
const VendaModel = require('./models/vendas'); 

// --- 2. Inicializa os modelos ---
// Cada modelo é instanciado usando a conexão 'sequelize'
const Car = CarModel(sequelize);
const Client = ClientModel(sequelize);
const TipoCarro = TipoCarroModel(sequelize);
const Venda = VendaModel(sequelize);

// --- 3. Definição de Relacionamentos (Associações) ---
console.log('🔗 Definindo associações (FKs) entre modelos...');

// 🚗 Carro ↔ TipoCarro (Um TipoCarro tem N Carros, mas cada Carro pertence a 1 TipoCarro)
TipoCarro.hasMany(Car, { foreignKey: 'id_tipo', as: 'carros' });
Car.belongsTo(TipoCarro, { foreignKey: 'id_tipo', as: 'tipo' });

// 🤝 Cliente ↔ Venda (Um cliente faz N Vendas)
Client.hasMany(Venda, { foreignKey: 'cpf_cliente', as: 'vendas' });
Venda.belongsTo(Client, { foreignKey: 'cpf_cliente', as: 'cliente' });

// 🚗 Carro ↔ Venda (Uma Venda está associada a um Carro)
Venda.belongsTo(Car, { foreignKey: 'carro_id', as: 'carro' });
Car.hasMany(Venda, { foreignKey: 'carro_id', as: 'transacoes' });


// Sincroniza o banco de dados e cria as tabelas.
async function initDatabase() {
    try {
        await sequelize.authenticate();
        console.log('✅ Conexão com o banco de dados estabelecida com sucesso.');
        
        // Sincroniza todos os modelos.
        await sequelize.sync({ alter: true }); 
        console.log('✅ Modelos e Associações sincronizados com o banco de dados.');
    } catch (error) {
        console.error('❌ Não foi possível conectar/sincronizar o banco de dados:', error);
    }
}

module.exports = {
    sequelize,
    Client,
    Car,
    Venda,
    TipoCarro,
    initDatabase
};