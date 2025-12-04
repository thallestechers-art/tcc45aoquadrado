const express = require('express');
const { initDatabase } = require('./db.js'); 
const router = require('./router.js'); 

const app = express();
const port = 8081;

// Middlewares
app.use(express.json()); // Processa requisições com corpo JSON

// ⚠️ Se você for usar um frontend React em outra porta, descomente o CORS
// const cors = require('cors');
// app.use(cors());

// --- Mapeamento de Rotas da API ---
app.get('/', router.homeRouter);

// Rotas de Clientes
app.post('/api/clients', router.clientCreateRouter);
app.get('/api/clients', router.clientListRouter);
app.get('/api/clients/:cpf', router.clientFindOneRouter);

// Rotas de Carros
app.post('/api/cars', router.carCreateRouter);
app.get('/api/cars', router.carListRouter);
app.get('/api/cars/:id', router.carFindOneRouter);
// Adicione PUT/DELETE aqui se precisar!

// Rotas de Vendas (Lógica de Negócio)
app.post('/api/sales', router.saleCreateRouter);
app.get('/api/sales', router.saleListRouter);


// --- Inicialização do Servidor ---
// Inicializamos o banco de dados e só depois subimos o servidor
initDatabase().then(() => {
    app.listen(port, () => {
        console.log('-------------------------------------------');
        console.log(`🚀 Servidor Express rodando em http://localhost:${port}`);
        console.log('Rotas principais prontas:');
        console.log(' - GET /api/cars (Catálogo)');
        console.log(' - POST /api/sales (Registrar Venda)');
        console.log(' - GET /api/sales (Ver Transações)');
        console.log('-------------------------------------------');
    });
});