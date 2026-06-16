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

const GOOGLE_CLIENT_ID = "230356738315-rulo4nos47t2735c3igpj24llavta530.apps.googleusercontent.com";

function gerenciarRetornoGoogle(resposta) {
    console.log("Token JWT recebido do Google:", resposta.credential);
    
    document.querySelector('#resultado').style.display = 'block';
    const statusGoogle = document.querySelector('#status-google');
    statusGoogle.innerText = "Autenticação com Google realizada com sucesso!";
    statusGoogle.style.color = "green";
}

window.onload = function () {
    // Cria dinamicamente o botão se ele não existir no HTML
    let buttonDiv = document.getElementById("buttonDiv");
    if (!buttonDiv) {
        buttonDiv = document.createElement("div");
        buttonDiv.id = "buttonDiv";
        document.body.appendChild(buttonDiv);
    }

    // Cria dinamicamente a área de resultado se ela não existir no HTML
    let resultadoDiv = document.getElementById("resultado");
    if (!resultadoDiv) {
        resultadoDiv = document.createElement("div");
        resultadoDiv.id = "resultado";
        resultadoDiv.style.display = "none";

        const statusP = document.createElement("p");
        statusP.id = "status-google";
        
        resultadoDiv.appendChild(statusP);
        document.body.appendChild(resultadoDiv);
    }

   
    google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: gerenciarRetornoGoogle 
    });

    google.accounts.id.renderButton(
        document.getElementById("buttonDiv"),
        { theme: "outline", size: "large" }  
    );
};
