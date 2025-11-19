/*CREATE TABLE IF NOT EXISTS pokemon(
    id INT PRIMARY KEY,
    nome VARCHAR(20) NOT NULL,
    hp INT DEFAULT 1, --Valor padrão
    defesa INT DEFAULT 1,
    id_tipo INT NOT NULL,
    FOREIGN KEY (id_tipo) REFERENCES tipos(id)
);*/

CREATE TABLE IF NOT EXISTS cars(
    id INT PRIMARY KEY,
    nome VARCHAR(30) NOT NULL,
    cv INT DEFAULT 100, --Valor padrão
    id_tipo INT NOT NULL,
    FOREIGN KEY (id_tipo) REFERENCES tipo_carros(id)
)
CREATE TABLE IF NOT EXISTS clientes(
    cpf INT PRIMARY KEY,
    nome VARCHAR(300) NOT NULL,
    condicaoFinanceira INT DEFAULT 100 --Valor padrão
)
CREATE TABLE IF NOT EXISTS vendas(
    quantidade VARCHAR(3854) NOT NULL,
    cpf_cliente INT NOT NULL,
    carro_id INT NOT NULL,
    PRIMARY KEY(cpf_cliente,carro_id),
    FOREIGN KEY (cpf_cliente) REFERENCES clientes(cpf),
    FOREIGN KEY (carro_id) REFERENCES cars(id)
)
CREATE TABLE IF NOT EXISTS tipo_carro(
    id INT PRIMARY KEY,
    nome VARCHAR(30) NOT NULL
)