// Importa as categorias de dados do arquivo data.js
import { categories } from './data.js';
// Importa a função para criar carrosséis do componente Carousel.js
import { createCarousel } from './components/Carousel.js';

// Adiciona um ouvinte de evento para quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    // Obtém o nome do perfil ativo do localStorage
    const nomePerfil = localStorage.getItem('perfilAtivoNome');
    // Obtém a imagem do perfil ativo do localStorage
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem');

    // Se nome e imagem do perfil estiverem disponíveis
    if (nomePerfil && imagemPerfil) {
        // Seleciona o link do perfil infantil
        const kidsLink = document.querySelector('.kids-link');
        // Seleciona o ícone do perfil
        const profileIcon = document.querySelector('.profile-icon');
        
        // Se o link existir, define o texto como o nome do perfil
        if (kidsLink) kidsLink.textContent = nomePerfil;
        // Se o ícone existir, define o src como a imagem do perfil
        if (profileIcon) profileIcon.src = imagemPerfil;
    }

    // Seleciona o container principal do conteúdo
    const container = document.getElementById('main-content');
    
    // Se o container existir
    if (container) {
        // Para cada categoria, cria um carrossel e adiciona ao container
        categories.forEach(category => {
            // Cria o carrossel para a categoria
            const carousel = createCarousel(category);
            // Adiciona o carrossel ao container
            container.appendChild(carousel);
        });
    }
});
