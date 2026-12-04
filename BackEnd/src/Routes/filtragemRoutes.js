const express = require("express");
const router = express.Router();

// Liga o endereço da API à função que busca as questões.
const filtroController = require("../Controllers/filtragemController");

router.get("/filtros", filtroController.buscarFiltros);
router.get("/", filtroController.buscarQuestoes);

module.exports = router;
