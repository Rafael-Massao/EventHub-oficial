class AutenticacaoDTO {
    constructor({ email, senha }) {
        this.email = email ? email.trim().toLowerCase() : ""; 
        this.senha = senha ? senha.trim() : "";
    }

    validar() {
        const emailValido = this.email.includes("@") && this.email.includes(".");
        const senhaValida = this.senha.length >= 4; // Exemplo: senha mínima de 4 caracteres

        return emailValido && senhaValida;
    }
}

function alternarTelas() {
    const blocoLogin = document.getElementById('blocoLogin');
    const blocoCadastro = document.getElementById('blocoCadastro');
    const card = document.getElementById('cardResultado');
    
    card.innerHTML = "";

    if (blocoLogin.style.display === "none") {
        blocoLogin.style.display = "block";
        blocoCadastro.style.display = "none";
    } else {
        blocoLogin.style.display = "none";
        blocoCadastro.style.display = "block";
    }
}

async function cadastrarUsuario() {
    const card = document.getElementById('cardResultado');
    const cadastroDTO = new AutenticacaoDTO({
        email: document.getElementById('cadEmail').value,
        senha: document.getElementById('cadSenha').value
    });
    if (!cadastroDTO.validar()) {
        card.innerHTML = "<p>Por favor, insira um e-mail válido e uma senha com mais de 4 caracteres.</p>";
        card.style.color = "#ff4d4d";
        return;
    }

    card.innerHTML = "<p style='color: #3498db;'>Salvando no banco de dados...</p>";

    try {
        const resposta = await fetch('/usuarios/cadastro', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                email: cadastroDTO.email, 
                senha: cadastroDTO.senha 
            })
        });

        const dados = await resposta.json();

        if (resposta.ok) {
            card.innerHTML = "<p style='color: #2ecc71;'>Conta criada com sucesso! Redirecionando para login...</p>";
            document.getElementById('cadEmail').value = "";
            document.getElementById('cadSenha').value = "";

            setTimeout(() => {
                alternarTelas();
            }, 2000);
        } else {
            card.innerHTML = `<p style='color: #ff4d4d;'>Erro: ${dados.erro}</p>`;
        }
    } catch (error) {
        card.innerHTML = "<p style='color: #ff4d4d;'>Erro ao conectar com o servidor.</p>";
    }
}

async function seguranca() {
    const card = document.getElementById('cardResultado');
    const loginDTO = new AutenticacaoDTO({
        email: document.getElementById('email').value,
        senha: document.getElementById('senha').value
    });
    if (!loginDTO.validar()) {
        card.innerHTML = "<p>Por favor, preencha os campos com dados válidos.</p>";
        card.style.color = "#ff4d4d";
        return;
    }

    card.innerHTML = "<p style='color: #3498db;'>Autenticando...</p>";

    try {
        const resposta = await fetch('/usuarios/login', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                email: loginDTO.email, 
                senha: loginDTO.senha 
            })
        });
        
        const dados = await resposta.json();

        if (resposta.ok) {
            card.innerHTML = "<p style='color: #2ecc71;'>Login realizado com sucesso!</p>";
            localStorage.setItem('idusuario', dados.usuario.idusuario);
            window.location.href = '/download.html'; 
        } else {
            card.innerHTML = `<h3 style="color: #ff4d4d;">Erro de Acesso</h3><p>${dados.mensagem || dados.erro}</p>`;
        }
    } catch (erro) {
        card.innerHTML = "<p>Erro ao conectar com o servidor.</p>";
        card.style.color = "#ff4d4d";
    }
}