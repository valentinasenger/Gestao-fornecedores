CREATE DATABASE IF NOT EXISTS fornecedor;

USE fornecedor;

CREATE TABLE IF NOT EXISTS fornecedores (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    razao_social VARCHAR(255) NOT NULL UNIQUE,
    segmento VARCHAR(50) NOT NULL,
    prazo_entrega INT NOT NULL,
    ativo BOOLEAN NOT NULL
);