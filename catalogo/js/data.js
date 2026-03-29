// Exporta um array de categorias de conteúdo
export const categories = [
    // Primeira categoria: "Mais assistidos"
    {
        // Título da categoria
        title: "Mais assitidos",
        // Array de itens (filmes/séries) na categoria
        items: [
            // Primeiro item: filme com imagem, top10, badge, badgeColor, progress, youtube
            {
                img: "https://m.media-amazon.com/images/S/pv-target-images/f9f2cb2b18920e85dc0cab8155d8d0b32ea69256a364e4ffe486136c329ee01a.jpg", top10: true, badge: "Clássico", badgeColor: "green", progress: 30,
                youtube: "https://www.youtube.com/watch?v=sARBJA7IUY0"
            },
            // Segundo item: filme com imagem, progress, youtube
            {
                img: "https://is1-ssl.mzstatic.com/image/thumb/Video124/v4/50/0c/9c/500c9c32-390a-04d5-af6e-9e4a6b486c79/pr_source.lsr/1200x675.jpg", progress: 20,
                youtube: "https://www.youtube.com/watch?v=8cOtTG1vIp8&pp=ygUndHJhaWxlciBvIGhvYmJpdCB1bWEgam9ybmFkYSBpbmVzcGVyYWRh"
            },
            // Terceiro item: filme com imagem, progress, youtube
            {
                img: "https://m.media-amazon.com/images/S/pv-target-images/b6eb0fc5a7f92d8dd8566e054950aab592ae2dc9c8ffbda9b517ed8c0b20ae0c.png", progress: 40,
                youtube: "https://www.youtube.com/watch?v=gI3txbPOM1U"
            },
            // Quarto item: filme com imagem, progress, youtube
            {
                img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj2IQ9xUhliCA5hyth0iBTKtvAcoj1rJqCzinOV19yhwa0YAwZ0OcfwHgZ9-osI84BM-6c8rp_VcoA8eN3OXJ_GGu8Yb9Ie5CczRAq-Hg0nC9TY23_rNlHt0XuxSa0cs5YjVIMggkedD-A/s1600/ISO_600x400_Mobile.png", progress: 0,
                youtube: "https://www.youtube.com/watch?v=LSpeM7G4zfY"
            },
        ]
    },
    // Segunda categoria: "Séries"
    {
        // Título da categoria
        title: "Séries",
        // Array de itens na categoria
        items: [
            // Primeiro item: série com img, top10, badge, badgeColor, youtube
            { img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3nW6jpy0EMx2NnaWF_ccVtef-yTsoj4m_Bg&s", top10: true, badge: "Nova temporada", badgeColor: "red", youtube: "youtube.com/watch?v=Hl12ms5bXHQ&pp=ygUWdHJhaWxlciBnYXJvdGEgZGUgZm9yYQ%3D%3D" },
            // Segundo item: série com img, top10, youtube
            { img: "https://m.media-amazon.com/images/S/pv-target-images/06a558d0056ba2bf866e9b64c6bd01ea2dd21fb5985a9e8c11c22e67a1920272.jpg", top10: true, youtube: "https://www.youtube.com/watch?v=m-CvfthZ4zg" },
            // Terceiro item: série com img, badge, badgeColor, youtube
            { img: "https://m.media-amazon.com/images/S/pv-target-images/b1a71a7669257836a43e41609f905e46860710310fb5344758eafb69d6b7f4f7.jpg", badge: "Novo episódio", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=GrGfIHBIVL4" },
            // Quarto item: série com img, badge, badgeColor, youtube
            { img: "https://br.web.img3.acsta.net/c_310_420/pictures/23/09/14/22/21/5601463.png", badge: "Novidade", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=YC8SLpnxsL4" },
        ]
    },
    // Terceira categoria: "Para maratonar"
    {
        // Título da categoria
        title: "Para maratonar",
        // Array de itens na categoria
        items: [
            // Primeiro item: série com img, top10, youtube
            { img: "https://occ-0-8407-2219.1.nflxso.net/dnm/api/v6/6AYY37jfdO6hpXcMjf9Yu5cnmO0/AAAABTD5IBluJHU26z36aocJP5-LWlluGDLKlhkZx7PC6d9aIyN-Sn8UEKSM0ViKuRB-L1ai9vbJ8Hb0D2sLIqGLBS9jogg_YfMQ1ExP.jpg?r=588", top10: true, youtube: "https://www.youtube.com/watch?v=R-EeF-wcYAU" },
            // Segundo item: série com img, top10, badge, badgeColor, youtube
            { img: "https://m.media-amazon.com/images/S/pv-target-images/cf8e3f5027bdd27fad56fd0295ff0d5bc7ad1a3480edaeeec922b584e9b12546._SX1080_FMjpg_.jpg", top10: true, badge: "Novidade", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=22R0j8UKRzY" },
            // Terceiro item: série com img, top10, badge, badgeColor, youtube
            { img: "https://m.media-amazon.com/images/S/pv-target-images/19cd098cb81794f39d5284df7405216362f13a26cb91e2a1e5bb9585dea4ec50.jpg", top10: true, badge: "Novo episódio", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=gYA5WOFhd-Y" },
            // Quarto item: série com img, top10, badge, badgeColor, youtube
            { img: "https://beam-images.warnermediacdn.com/BEAM_LWM_DELIVERABLES/c8ea8e19-cae7-4683-9b62-cdbbed744784/914da85b-244a-11ef-8e04-12093494333d?host=wbd-images.prod-vod.h264.io&partner=beamcom", top10: true, badge: "Novo episódio", badgeColor: "red", youtube: "https://www.youtube.com/watch?v=Y5kXImSyKw0" },
        ]
    }
];
