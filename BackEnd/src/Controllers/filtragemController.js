const filtroModel = require("../Models/filtragemModel");

// Recebe os filtros enviados pela página e devolve as questões encontradas.
async function buscarQuestoes(req, res){
    try{
        // Os filtros são enviados pela URL.
        const { nomet, instituicao, nomed } = req.query;

        // Busca as questões no banco usando os filtros informados.
        const resultado = await filtroModel.buscarQuestoes(
            nomet,
            instituicao,
            nomed
        );

        res.status(200).json(resultado);
    } catch(erro) {
        res.status(500).json({
            mensagem: "Erro ao buscar questões",
            erro: erro.message
        });
    }
}

module.exports = {
    buscarQuestoes
};