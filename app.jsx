import React, { useState, useEffect, useCallback } from 'react';
import { Truck, Users, RefreshCw, Car } from 'lucide-react';

// URL base da sua API Express
const API_BASE_URL = 'http://localhost:8081/api';

// Cores do Tema
const PRIMARY_COLOR_HEX = '#6b0000'; // Vinho / Bordô
const ACCENT_COLOR_HEX = '#a50000'; // Um tom um pouco mais claro para hover/ativos

// --- Componente de Cartão de Resumo ---
const SummaryCard = ({ title, icon: Icon, count, className = '' }) => (
    <div className={`bg-white p-6 rounded-xl shadow-lg transition duration-300 hover:shadow-xl ${className}`}>
        <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
            <Icon className="w-6 h-6" style={{ color: PRIMARY_COLOR_HEX }} />
        </div>
        <p className="mt-4 text-4xl font-bold" style={{ color: PRIMARY_COLOR_HEX }}>{count}</p>
        <p className="text-sm text-gray-500 mt-1">Itens cadastrados via API.</p>
    </div>
);

// --- Componente Principal (App) ---
const App = () => {
    const [cars, setCars] = useState([]);
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Função única para buscar dados
    const fetchAllData = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const carsPromise = fetch(`${API_BASE_URL}/cars`).then(res => res.json());
            const clientsPromise = fetch(`${API_BASE_URL}/clients`).then(res => res.json());

            const [carsData, clientsData] = await Promise.all([carsPromise, clientsPromise]);

            setCars(carsData.data || []);
            setClients(clientsData.data || []);

        } catch (e) {
            console.error("Falha ao carregar dados da API:", e);
            setError("Não foi possível conectar ao servidor backend (porta 8081). Verifique se o app.js está rodando.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAllData();
    }, [fetchAllData]);

    // Renderização de estado de carregamento
    if (loading) {
        return (
            <div className="min-h-screen grid place-items-center bg-gray-50 p-4">
                <div className="text-center" style={{ color: PRIMARY_COLOR_HEX }}>
                    <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-2" />
                    <p className="font-semibold">Conectando ao Servidor Backend...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-sans">
            {/* Cabeçalho */}
            <header className="mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 flex items-center" style={{ color: PRIMARY_COLOR_HEX }}>
                    <Truck className="w-8 h-8 mr-2" />
                    TGP Motors - Painel Simplificado
                </h1>
                <p className="text-gray-500 mt-1">Visão geral do sistema (API Express: http://localhost:8081)</p>
            </header>

            {/* Mensagem de Erro (se houver) */}
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl relative mb-6">
                    <strong className="font-bold">Erro de Conexão: </strong>
                    <span className="block sm:inline">{error}</span>
                    <button onClick={fetchAllData} className="ml-4 underline font-semibold transition hover:opacity-75">
                        Tentar Novamente
                    </button>
                </div>
            )}

            {/* Cartões de Resumo */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <SummaryCard 
                    title="Carros no Catálogo" 
                    icon={Car} 
                    count={cars.length} 
                />
                <SummaryCard 
                    title="Clientes Cadastrados" 
                    icon={Users} 
                    count={clients.length} 
                />
            </div>
            
            {/* Listas Detalhadas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Lista de Carros */}
                <div>
                    <h2 className="text-xl font-bold mb-3" style={{ color: PRIMARY_COLOR_HEX }}>
                        Catálogo de Carros ({cars.length})
                    </h2>
                    <div className="bg-white shadow-lg rounded-xl max-h-96 overflow-y-auto border" style={{ borderColor: PRIMARY_COLOR_HEX }}>
                        {cars.length > 0 ? (
                            cars.map((car, index) => (
                                <div key={car.id} className={`p-3 border-b border-gray-100 hover:bg-gray-50 transition ${index % 2 === 0 ? '' : ''}`}>
                                    <p className="font-medium">{car.nome} ({car.cv} CV)</p>
                                    <p className="text-xs text-gray-500">ID: {car.id} | Tipo: {car.id_tipo}</p>
                                </div>
                            ))
                        ) : (
                            <p className="p-4 text-gray-500 text-sm italic text-center">Nenhum carro encontrado.</p>
                        )}
                    </div>
                </div>

                {/* Lista de Clientes */}
                <div>
                    <h2 className="text-xl font-bold mb-3" style={{ color: PRIMARY_COLOR_HEX }}>
                        Clientes Cadastrados ({clients.length})
                    </h2>
                    <div className="bg-white shadow-lg rounded-xl max-h-96 overflow-y-auto border" style={{ borderColor: PRIMARY_COLOR_HEX }}>
                        {clients.length > 0 ? (
                            clients.map((client, index) => (
                                <div key={client.cpf} className={`p-3 border-b border-gray-100 hover:bg-gray-50 transition ${index % 2 === 0 ? '' : ''}`}>
                                    <p className="font-medium">{client.nome}</p>
                                    <p className="text-xs text-gray-500">CPF: {client.cpf} | Condição Financeira: {client.condicaoFinanceira}</p>
                                </div>
                            ))
                        ) : (
                            <p className="p-4 text-gray-500 text-sm italic text-center">Nenhum cliente encontrado.</p>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default App;