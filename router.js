const { sequelize, Client, Car, Sale } = require('./db.js');

// --- Rotas de Teste e Informação ---

exports.homeRouter = async (req, res) => {
    res.json({ 
        page: "HOME - API TGP MOTORS", 
        status: "online",
        message: "Bem-vindo ao Backend do seu TCC!",
        endpoints: [
            '/api/clients', 
            '/api/cars', 
            '/api/sales'
        ]
    });
};

// --- Rotas de Clientes (CRUD) ---

// [POST] /api/clients - Cria um novo cliente
exports.clientCreateRouter = async (req, res) => {
    try {
        const { cpf, nome, condicaoFinanceira } = req.body;
        const client = await Client.create({ cpf, nome, condicaoFinanceira });
        res.status(201).json({ message: "Cliente criado com sucesso ✅", data: client });
    } catch (error) {
        res.status(500).json({ error: "Erro ao criar cliente. O CPF pode já estar cadastrado.", details: error.message });
    }
};

// [GET] /api/clients - Lista todos os clientes
exports.clientListRouter = async (req, res) => {
    try {
        const clients = await Client.findAll();
        res.json({ total: clients.length, data: clients });
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar clientes", details: error.message });
    }
};

// [GET] /api/clients/:cpf - Busca 1 cliente pelo CPF
exports.clientFindOneRouter = async (req, res) => {
    try {
        const { cpf } = req.params;
        const client = await Client.findByPk(cpf);
        if (!client) return res.status(404).json({ error: "Cliente não encontrado" });
        res.json({ message: "Cliente encontrado ✅", data: client });
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar cliente", details: error.message });
    }
};

// --- Rotas de Carros (CRUD) ---

// [POST] /api/cars - Adiciona um novo carro (Estoque)
exports.carCreateRouter = async (req, res) => {
    try {
        const { marca, modelo, ano, preco, quilometragem } = req.body;
        if (!marca || !modelo || !ano || !preco) {
            return res.status(400).json({ error: "Campos obrigatórios ausentes" });
        }
        const newCar = await Car.create({ marca, modelo, ano, preco, quilometragem, statusVenda: 'Disponível' });
        res.status(201).json({ message: "Carro adicionado ao catálogo ✅", data: newCar });
    } catch (error) {
        res.status(500).json({ error: "Erro ao adicionar carro", details: error.message });
    }
};

// [GET] /api/cars - Lista todos os carros à venda (Catálogo)
exports.carListRouter = async (req, res) => {
    try {
        const cars = await Car.findAll();
        res.json({ total: cars.length, data: cars });
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar catálogo de carros", details: error.message });
    }
};

// [GET] /api/cars/:id - Busca um carro por ID
exports.carFindOneRouter = async (req, res) => {
    try {
        const { id } = req.params;
        const car = await Car.findByPk(id);
        if (!car) return res.status(404).json({ error: "Carro não encontrado" });
        res.json({ message: "Carro encontrado ✅", data: car });
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar carro", details: error.message });
    }
};

// --- Rotas de Vendas (Business Logic) ---

// [POST] /api/sales - Registra uma nova venda
exports.saleCreateRouter = async (req, res) => {
    // Usamos uma transação para garantir que o Carro só seja vendido se o registro de Venda for bem-sucedido.
    const transaction = await sequelize.transaction();
    try {
        const { clientCpf, carId, finalPrice } = req.body;

        if (!clientCpf || !carId || !finalPrice) {
            return res.status(400).json({ error: "CPF do cliente, ID do carro e preço final são obrigatórios." });
        }

        // 1. Verifica a disponibilidade do carro
        const car = await Car.findByPk(carId, { transaction });
        if (!car) {
            await transaction.rollback();
            return res.status(404).json({ error: "Carro não encontrado." });
        }
        if (car.statusVenda !== 'Disponível') {
            await transaction.rollback();
            return res.status(409).json({ error: `O carro já está ${car.statusVenda.toLowerCase()}.` });
        }

        // 2. Cria o registro de Venda
        const newSale = await Sale.create({
            clientCpf,
            carId,
            finalPrice,
            status: 'Aprovada'
        }, { transaction });

        // 3. Atualiza o status do carro para 'Vendido'
        await car.update({ statusVenda: 'Vendido' }, { transaction });

        // 4. Confirma a transação
        await transaction.commit();

        res.status(201).json({ 
            message: "Venda registrada e status do carro atualizado com sucesso! 🎉", 
            sale: newSale,
            carStatus: car.statusVenda
        });

    } catch (error) {
        await transaction.rollback(); // Desfaz tudo em caso de erro
        res.status(500).json({ error: "Erro ao registrar a venda.", details: error.message });
    }
};

// [GET] /api/sales - Lista todas as vendas, incluindo dados do cliente e do carro
exports.saleListRouter = async (req, res) => {
    try {
        const sales = await Sale.findAll({
            // Inclui os dados do Cliente e do Carro na resposta
            include: [
                { model: Client, as: 'client', attributes: ['nome', 'cpf'] },
                { model: Car, as: 'car', attributes: ['marca', 'modelo', 'ano', 'preco'] }
            ]
        });
        res.json({ total: sales.length, data: sales });
    } catch (error) {
        res.status(500).json({ error: "Erro ao buscar vendas", details: error.message });
    }
};