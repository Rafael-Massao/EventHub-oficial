document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('uploadForm') || document.querySelector('form'); 

    if (!form) {
        console.error('❌ Formulário de upload não foi encontrado na página HTML.');
        return;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault(); // Impede a página de recarregar com o erro Cannot GET

        const formData = new FormData();
        // 🌟 CORRIGIDO: Captura o input de arquivo pelo ID correto definido no seu HTML
        const arquivoInput = document.getElementById('meu-input');
        
        if (!arquivoInput || !arquivoInput.files[0]) {
            alert('Por favor, selecione um arquivo de imagem antes de clicar em Enviar!');
            return;
        }

        const arquivoReal = arquivoInput.files[0];
        
        // Pega o ID do usuário logado (professor ou admin) salvo no login
        const idUsuarioLogado = localStorage.getItem('idusuario') || 2;

        // Monta o formulário de envio multipart/form-data
        formData.append('banner', arquivoReal);
        formData.append('usuario_idusuario', idUsuarioLogado); 

        try {
            // Dispara a requisição para o servidor backend
            const resposta = await fetch('http://localhost:3000/eventos/upload', {
                method: 'POST',
                body: formData 
            });

            const dados = await resposta.json();

            if (resposta.ok) {
                alert('🚀 Banner enviado e cadastrado no banco com sucesso!');
                window.location.reload(); 
            } else {
                alert('Erro no servidor: ' + (dados.erro || 'Falha ao salvar.'));
            }

        } catch (erro) {
            console.error('Erro na requisição:', erro);
            alert('Erro ao conectar com o servidor de upload.');
        }
    });
});