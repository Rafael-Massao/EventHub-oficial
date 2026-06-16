require('dotenv').config();
const express = require('express');
const cors = require('cors'); 
const multer = require('multer'); 
const path = require('path');
const sequelize = require('./src/config/database'); 
const Evento = require('./src/models/evento');
const Usuario = require('./src/models/usuario');

const app = express();
const port = 3000;

// Configuração do Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'src/uploads/'); 
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Middlewares e Rotas Estáticas
app.use(cors()); 
app.use(express.json()); 
app.use(express.static(path.join(__dirname, 'src', 'views'))); 
app.use('/controllers', express.static(path.join(__dirname, 'src', 'controllers')));
app.use('/uploads', express.static(path.join(__dirname, 'src', 'uploads')));

app.use('/img', express.static(path.join(__dirname, 'src', 'img')));

// Configuração do Token de segurança antigo
const TOKEN_VALIDO = "Bearer SENAI2026";

// Middleware de Segurança
function verificarSeguranca(req, res, next) {
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
        return res.status(401).json({ 
            erro: "Não autorizado", 
            mensagem: "Token não fornecido." 
        });
    }
    if (authHeader !== TOKEN_VALIDO) {
        return res.status(403).json({ 
            erro: "Proibido", 
            mensagem: "Token inválido." 
        });
    } 
    next();
}

// Rota Raiz (Login)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'views', 'login.html'));
});

// Rota da Tela de Upload
app.get('/download.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'src', 'views', 'download.html'));
});

// Rota de Validação do Login (Antiga do outro grupo)
app.get('/usuarios', verificarSeguranca, (req, res) => {
    res.json({ status: "Sucesso", message: "Acesso autorizado!" });
});

// 🔥 ADICIONADA AQUI: Rota Dinâmica de Login (Busca real no MySQL)
app.post('/usuarios/login', async (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ erro: 'E-mail e senha são obrigatórios.' });
    }

    try {
        // Busca o usuário correspondente ao e-mail no MySQL via Sequelize
        const usuarioEncontrado = await Usuario.findOne({ where: { email: email } });

        // Se o usuário não existir ou a senha estiver incorreta
        if (!usuarioEncontrado || usuarioEncontrado.senha_hash !== senha) {
            return res.status(401).json({ 
                erro: 'Não autorizado', 
                mensagem: 'E-mail ou senha inválidos.' 
            });
        }

        // Se passar nas validações, retorna sucesso e o objeto do usuário
        return res.json({
            status: "Sucesso",
            mensagem: "Acesso autorizado!",
            usuario: usuarioEncontrado
        });

    } catch (error) {
        console.error('❌ Erro no login:', error);
        return res.status(500).json({ erro: 'Erro interno ao processar o login.' });
    }
});

// Rota de Cadastro de Usuário automático
app.post('/usuarios/cadastro', async (req, res) => {
    const { email, senha } = req.body;
    try {
        const novoUsuario = await Usuario.create({
            nome: 'Admin EventHub',
            email: email,
            senha_hash: senha 
        });
        return res.json({ mensagem: 'Usuário mapeado!', usuario: novoUsuario });
    } catch (error) {
        return res.status(500).json({ erro: 'Erro ao registrar usuário no banco.' });
    }
});

// Rota de Upload do Banner
app.post('/eventos/upload', upload.single('banner'), async (req, res) => {
    if (!req.file) return res.status(400).json({ erro: 'Nenhum arquivo enviado.' });
    try {
        const idDoUsuarioLogado = req.body.usuario_idusuario; 
        if (!idDoUsuarioLogado) return res.status(400).json({ erro: 'ID do usuário não enviado.' });

        const novoArquivo = await Evento.create({
            nomeArquivo: req.file.filename,
            tipoArquivo: req.file.mimetype,
            tamanhoArquivo: req.file.size,
            usuario_idusuario: idDoUsuarioLogado 
        });
        return res.json({ mensagem: 'Upload salvo com sucesso!', arquivo: novoArquivo });
    } catch (error) {
        return res.status(500).json({ erro: 'Erro ao registrar dados no banco.' });
    }
});

// Rota de Download
app.get('/eventos/download/:nomeArquivo', (req, res) => {
    const caminhoDoArquivo = path.join(__dirname, 'src', 'uploads', req.params.nomeArquivo);
    res.sendFile(caminhoDoArquivo);
});

// Inicialização
const iniciarServidor = async () => {
    try {
        await sequelize.sync(); 
        console.log('✅ Banco integrado com sucesso!'); 
        app.listen(port, () => console.log(`🚀 Servidor rodando: http://localhost:${port}`));
    } catch (error) {
        console.error('❌ Erro ao iniciar:', error); 
    }
};
iniciarServidor();