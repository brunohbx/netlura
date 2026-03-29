// Script para alternar entre dark e light mode
// Seleciona o botão de alternância de tema pelo ID
const themeToggle = document.getElementById('theme-toggle');
// Seleciona o elemento body do documento
const body = document.body;

// Verifica se há uma preferência salva no localStorage
// Obtém o tema salvo do localStorage
const savedTheme = localStorage.getItem('theme');
// Se houver um tema salvo, adiciona a classe correspondente ao body e atualiza o botão
if (savedTheme) {
    body.classList.add(savedTheme);
    updateButtonText();
}

// Função para alternar o tema
// Adiciona um ouvinte de evento de clique ao botão de alternância
themeToggle.addEventListener('click', () => {
    // Alterna a classe 'light-mode' no body
    body.classList.toggle('light-mode');
    // Define o tema atual baseado na presença da classe 'light-mode'
    const currentTheme = body.classList.contains('light-mode') ? 'light-mode' : '';
    // Salva o tema atual no localStorage
    localStorage.setItem('theme', currentTheme);
    // Atualiza o texto do botão
    updateButtonText();
});

// Função para atualizar o texto do botão
function updateButtonText() {
    // Verifica se o body tem a classe 'light-mode'
    if (body.classList.contains('light-mode')) {
        // Define o texto do botão como ícone de lua para indicar dark mode
        themeToggle.textContent = '🌙'; // Ícone de lua para dark mode
    } else {
        // Define o texto do botão como ícone de sol para indicar light mode
        themeToggle.textContent = '☀️'; // Ícone de sol para light mode
    }
}

// Adiciona um ouvinte de evento para quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    // Seleciona todos os links de perfil
	const perfilLinks = document.querySelectorAll('.perfil');

	// Para cada link de perfil, adiciona um ouvinte de clique
	perfilLinks.forEach(link => {
		link.addEventListener('click', (event) => {
			// Encontra o elemento de item de perfil mais próximo
			const item = link.closest('.item-perfil');
			// Se não encontrar, retorna
			if (!item) return;

			// Seleciona o elemento de nome do perfil
			const nomeEl = item.querySelector('.nome-perfil');
			// Seleciona a imagem do perfil
			const imgEl = item.querySelector('img');

			// Obtém o texto do nome, removendo espaços em branco
			const nome = nomeEl ? nomeEl.textContent.trim() : '';
			// Obtém o src da imagem
			let imgSrc = imgEl ? imgEl.getAttribute('src') : '';

			// Ajusta caminho relativo para que funcione a partir de catalogo/catalogo.html
			// Se for um caminho relativo como "assets/1.webp", prefixa "../" para apontar ao root
			if (imgSrc && !imgSrc.startsWith('http') && !imgSrc.startsWith('/') && !imgSrc.startsWith('..')) {
				imgSrc = '../' + imgSrc;
			}

			// Tenta salvar o nome e imagem do perfil ativo no localStorage
			try {
				localStorage.setItem('perfilAtivoNome', nome);
				localStorage.setItem('perfilAtivoImagem', imgSrc);
			} catch (e) {
				// Silencia erros de localStorage (ex: modo privado)
				console.warn('Não foi possível salvar o perfil ativo no localStorage', e);
			}

			// Deixar o link navegar normalmente para catalogo.html
		});
	});
});
