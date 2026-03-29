// Importa a função para criar cartões do componente Card.js
import { createCard } from './Card.js';

// Função para criar um carrossel de filmes
export function createCarousel(category) {
    // Cria um elemento div para a seção do slider
    const section = document.createElement('div');
    // Define a classe da seção
    section.className = 'slider-section';

    // Cria um cabeçalho para o título e indicadores
    const header = document.createElement('div');
    // Define a classe do cabeçalho
    header.className = 'slider-header';

    // Cria um elemento h2 para o título
    const title = document.createElement('h2');
    // Define a classe do título
    title.className = 'slider-title';
    // Define o texto do título
    title.innerText = category.title;

    // Cria um elemento div para os indicadores
    const indicators = document.createElement('div');
    // Define a classe dos indicadores
    indicators.className = 'slider-indicators';

    // Adiciona o título e indicadores ao cabeçalho
    header.appendChild(title);
    header.appendChild(indicators);
    // Adiciona o cabeçalho à seção
    section.appendChild(header);

    // Cria um elemento div para a linha de filmes
    const row = document.createElement('div');
    // Define a classe da linha
    row.className = 'movie-row';

    // Para cada item na categoria, cria um cartão e adiciona à linha
    category.items.forEach(item => {
        // Cria o cartão para o item
        const card = createCard(item);
        // Adiciona o cartão à linha
        row.appendChild(card);
    });

    // Adiciona a linha à seção
    section.appendChild(row);
    // Retorna a seção criada
    return section;
}
