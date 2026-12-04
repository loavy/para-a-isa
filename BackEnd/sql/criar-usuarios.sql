-- Execute em um banco que já tem as questões. Preserva as tabelas existentes.
BEGIN;
CREATE TABLE IF NOT EXISTS usuario (
    id_usuario SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(254) NOT NULL UNIQUE,
    senha_hash VARCHAR(100) NOT NULL,
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT usuario_email_normalizado CHECK (email = lower(btrim(email)))
);
ALTER TABLE usuario ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE usuario FROM PUBLIC;

COMMIT;

-- Para gerar o INSERT com sua senha já convertida em hash, execute em BackEnd:
-- npm run usuario:sql -- seu@email.com "Seu Nome"
-- Cole o INSERT gerado no SQL Editor do seu banco.
