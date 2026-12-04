const filtroModel = require("../Models/filtragemModel");

// Recebe os filtros enviados pela página e devolve as questões encontradas.
async function buscarQuestoes(req, res){
    try{
        // Os filtros são enviados pela URL.
        const { nomet, instituicao, nomed, nomea } = req.query;
        if ([nomet, instituicao, nomed, nomea].some(valor => valor !== undefined && typeof valor !== 'string')) {
            return res.status(400).json({ mensagem: 'Os filtros devem ser textos únicos.' });
        }

        // Busca as questões no banco usando os filtros informados.
        const resultado = await filtroModel.buscarQuestoes(
            nomet,
            instituicao,
            nomed,
            nomea
        );

        res.status(200).json(resultado);
    } catch(erro) {
        res.status(500).json({
            mensagem: "Erro ao buscar questões",
            erro: erro.message
        });
    }
}

async function buscarFiltros(req, res) {
    const { nomea } = req.query;
    if (nomea !== undefined && typeof nomea !== 'string') {
        return res.status(400).json({ mensagem: 'A área deve ser um texto único.' });
    }
    try {
        res.json(await filtroModel.buscarFiltros(nomea));
    } catch (erro) {
        res.status(500).json({ mensagem: 'Erro ao carregar filtros' });
    }
}

module.exports = { buscarQuestoes, buscarFiltros };
