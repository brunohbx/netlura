// Função para extrair o ID do vídeo do YouTube de uma URL
export function getYouTubeId(url) {
    // Se não houver URL, retorna um ID padrão
    if (!url) return "7RUA0IOfar8";
    // Se a URL contiver 'v=', divide pela parte após 'v=' e pega o primeiro elemento antes de '&'
    if (url.includes('v=')) {
        return url.split('v=')[1].split('&')[0];
    }
    // Caso contrário, pega a última parte da URL após '/'
    return url.split('/').pop();
}

// Função para gerar uma pontuação de correspondência aleatória
export function getRandomMatchScore() {
    // Retorna um número aleatório entre 80 e 99
    return Math.floor(Math.random() * 20 + 80);
}

// Função para gerar uma duração aleatória baseada no progresso
export function getRandomDuration(hasProgress) {
    // Se houver progresso, retorna '10 temporadas', senão uma duração de filme aleatória
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

// Função para gerar um badge de idade aleatório
export function getRandomAgeBadge() {
    // Retorna aleatoriamente 'A16' com classe 'red-accent' ou '16' sem classe
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}
