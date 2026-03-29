// Importa funções utilitárias do arquivo utils.js
import { getYouTubeId, getRandomMatchScore, getRandomDuration, getRandomAgeBadge } from '../utils.js';

// Função para criar um cartão de filme
export function createCard(item) {
    // Cria um elemento div para o cartão
    const card = document.createElement('div');
    // Define a classe do cartão como 'movie-card'
    card.className = 'movie-card';
    // Se o item tiver progresso, adiciona a classe 'has-progress'
    if (item.progress) {
        card.classList.add('has-progress');
    }

    // Cria um elemento img para a capa do filme
    const img = document.createElement('img');
    // Define o src da imagem
    img.src = item.img;
    // Define o alt da imagem
    img.alt = `Movie cover`;

    // Cria um elemento iframe para o vídeo do YouTube
    const iframe = document.createElement('iframe');
    // Define frameBorder como 0
    iframe.frameBorder = "0";
    // Define allow para autoplay e encrypted-media
    iframe.allow = "autoplay; encrypted-media";

    // Obtém o ID do vídeo do YouTube
    const videoId = getYouTubeId(item.youtube);

    // Adiciona o iframe e a imagem ao cartão
    card.appendChild(iframe);
    card.appendChild(img);

    // Obtém um badge de idade aleatório
    const ageBadge = getRandomAgeBadge();

    // Cria um elemento div para os detalhes do cartão
    const details = document.createElement('div');
    // Define a classe dos detalhes
    details.className = 'card-details';
    // Define o HTML interno dos detalhes com botões e informações
    details.innerHTML = `
        <div class="details-buttons">
            <div class="left-buttons">
                <button class="btn-icon btn-play-icon"><i class="fas fa-play" style="margin-left:2px;"></i></button>
                ${item.progress ? '<button class="btn-icon"><i class="fas fa-check"></i></button>' : '<button class="btn-icon"><i class="fas fa-plus"></i></button>'}
                <button class="btn-icon"><i class="fas fa-thumbs-up"></i></button>
            </div>
            <div class="right-buttons">
                <button class="btn-icon"><i class="fas fa-chevron-down"></i></button>
            </div>
        </div>
        <div class="details-info">
            <span class="match-score">${getRandomMatchScore()}% relevante</span>
            <span class="age-badge ${ageBadge.class}">${ageBadge.text}</span>
            <span class="duration">${getRandomDuration(item.progress)}</span>
            <span class="resolution">HD</span>
        </div>
        <div class="details-tags">
            <span>Empolgante</span>
            <span>Animação</span>
            <span>Ficção</span>
        </div>
    `;
    // Adiciona os detalhes ao cartão
    card.appendChild(details);

    // Se o item tiver progresso, cria uma barra de progresso
    if (item.progress) {
        // Cria um container para a barra de progresso
        const pbContainer = document.createElement('div');
        // Define a classe do container
        pbContainer.className = 'progress-bar-container';
        // Cria o valor da barra de progresso
        const pbValue = document.createElement('div');
        // Define a classe do valor
        pbValue.className = 'progress-value';
        // Define a largura baseada no progresso
        pbValue.style.width = `${item.progress}%`;
        // Adiciona o valor ao container
        pbContainer.appendChild(pbValue);
        // Adiciona o container ao cartão
        card.appendChild(pbContainer);
    }

    // Declara uma variável para o timeout de reprodução
    let playTimeout;
    // Adiciona um ouvinte de mouseenter ao cartão
    card.addEventListener('mouseenter', () => {
        // Obtém o retângulo do cartão
        const rect = card.getBoundingClientRect();
        // Obtém a largura da janela
        const windowWidth = window.innerWidth;
        
        // Se o cartão estiver próximo da esquerda, adiciona classe 'origin-left'
        if (rect.left < 100) {
            card.classList.add('origin-left');
        // Se estiver próximo da direita, adiciona 'origin-right'
        } else if (rect.right > windowWidth - 100) {
            card.classList.add('origin-right');
        }

        // Define um timeout para iniciar a reprodução após 600ms
        playTimeout = setTimeout(() => {
            // Define o src do iframe para o vídeo do YouTube com autoplay
            iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&modestbranding=1&loop=1&playlist=${videoId}`;
            // Adiciona classe 'playing' ao iframe
            iframe.classList.add('playing');
            // Adiciona classe 'playing-video' à imagem
            img.classList.add('playing-video');
        }, 600);
    });

    // Adiciona um ouvinte de mouseleave ao cartão
    card.addEventListener('mouseleave', () => {
        // Limpa o timeout
        clearTimeout(playTimeout);
        // Remove classes 'playing'
        iframe.classList.remove('playing');
        img.classList.remove('playing-video');
        // Limpa o src do iframe
        iframe.src = "";
        // Remove classes de origem
        card.classList.remove('origin-left');
        card.classList.remove('origin-right');
    });

    // Retorna o cartão criado
    return card;
}
