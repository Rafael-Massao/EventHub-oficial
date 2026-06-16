// Função para alternar visualmente entre Login e Cadastro
function alternarTelas() {
    const blocoLogin = document.getElementById('blocoLogin');
    const blocoCadastro = document.getElementById('blocoCadastro');
    const card = document.getElementById('cardResultado');
    
    card.innerHTML = ""; // Limpa mensagens anteriores

    if (blocoLogin.style.display === "none") {
        blocoLogin.style.display = "block";
        blocoCadastro.style.display = "none";
    } else {
        blocoLogin.style.display = "none";
        blocoCadastro.style.display = "block";
    }
}

// 👤 FUNÇÃO DE CADASTRO (Salva no MySQL)
async function cadastrarUsuario() {
    const card = document.getElementById('cardResultado');
    const email = document.getElementById('cadEmail').value;
    const senha = document.getElementById('cadSenha').value;

    if (!email || !senha) {
        card.innerHTML = "<p>Preencha todos os campos para cadastrar.</p>";
        card.style.color = "red";
        return;
    }

    card.innerHTML = "<p style='color: blue;'>Salvando no banco de dados...</p>";

    try {
        const resposta = await fetch('/usuarios/cadastro', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, senha })
        });

        const dados = await resposta.json();

        if (resposta.ok) {
            card.innerHTML = "<p style='color: green;'>Conta criada com sucesso! Redirecionando para login...</p>";
            
            // Limpa os campos de cadastro
            document.getElementById('cadEmail').value = "";
            document.getElementById('cadSenha').value = "";

            // Depois de 2 segundos, volta para a tela de login automaticamente
            setTimeout(() => {
                alternarTelas();
            }, 2000);
        } else {
            card.innerHTML = `<p style='color: red;'>Erro: ${dados.erro}</p>`;
        }
    } catch (error) {
        card.innerHTML = "<p style='color: red;'>Erro ao conectar com o servidor.</p>";
    }
}

// 🔐 FUNÇÃO DE LOGIN (Busca no MySQL)
async function seguranca() {
    const card = document.getElementById('cardResultado');
    const emailDigitado = document.getElementById('email').value;
    const senhaDigitada = document.getElementById('senha').value;

    if (!emailDigitado || !senhaDigitada) {
        card.innerHTML = "<p>Por favor, preencha todos os campos.</p>";
        card.style.color = "red";
        return;
    }

    card.innerHTML = "<p style='color: blue;'>Autenticando...</p>";

    try {
        const resposta = await fetch('/usuarios/login', { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: emailDigitado, senha: senhaDigitada })
        });
        
        const dados = await resposta.json();

        if (resposta.ok) {
            card.innerHTML = "<p style='color: green;'>Login realizado com sucesso!</p>";
            localStorage.setItem('idusuario', dados.usuario.idusuario);
            window.location.href = '/download.html'; 
        } else {
            card.innerHTML = `<h3 style="color: red;">Erro de Acesso</h3><p>${dados.mensagem || dados.erro}</p>`;
        }
    } catch (erro) {
        card.innerHTML = "<p>Erro ao conectar com o servidor.</p>";
        card.style.color = "red";
    }
}