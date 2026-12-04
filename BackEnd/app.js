
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 3000;
const frontendOrigins = (process.env.FRONTEND_URL || '')
    .split(',')
    .map(origin => origin.trim())
    .filter(Boolean);
const allowedOrigins = new Set([
    ...frontendOrigins,
    'http://localhost:8081',
    'http://127.0.0.1:8081'
]);

// Configurações do servidor
app.use(cors({
    origin: !process.env.FRONTEND_URL || frontendOrigins.includes('*')
        ? '*'
        : (origin, callback) => {
            callback(null, !origin || allowedOrigins.has(origin));
        }
}));

app.use(express.json());
app.use('/assets', express.static(path.join(__dirname, 'public', 'assets')));

// Rota inicial
app.get('/', (req, res) => {
    res.json({
        mensagem: 'Backend do Hub do Conhecimento funcionando!'
    });
});

// Rota do login
const authRoutes = require('./src/Routes/authRoutes');
app.use('/api/auth', authRoutes);

// Rota das questões
const filtragemRoutes = require('./src/Routes/filtragemRoutes');
app.use('/api/questoes', filtragemRoutes);

// Rota de informações da API
app.get('/api', (req, res) => {
    res.json({
        mensagem: 'API do Hub do Conhecimento',
        versao: '3.0',
        ambiente: process.env.NODE_ENV || 'development',
        banco: 'PostgreSQL'
    });
});

// Inicialização local
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
}

module.exports = app;
