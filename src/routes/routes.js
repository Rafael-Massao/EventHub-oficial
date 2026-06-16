const express = require('express');
const router = express.Router();
const eventoController = require('../controllers/eventoController');

// Define as rotas para o recurso "Eventos"
router.get('/', eventoController.listarEventos);  // Rota para listar
router.post('/', eventoController.criarEvento);  // Rota para cadastrar

module.exports = router;