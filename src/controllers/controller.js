const Evento = require('../models/Evento');

// Listar todos os eventos (GET)
const listarEventos = async (req, res) => {
    try {
        const eventos = await Evento.findAll();
        return res.json(eventos);
    } catch (error) {
        return res.status(500).json({ erro: 'Erro ao buscar eventos.' });
    }
};

// Criar um novo evento (POST)
const criarEvento = async (req, res) => {
    try {
        const novoEvento = await Evento.create(req.body);
        return res.status(201).json(novoEvento);
    } catch (error) {
        return res.status(500).json({ erro: 'Erro ao criar evento.' });
    }
};

module.exports = {
    listarEventos,
    criarEvento
};