console.log("Testando o index.js");

const profileLinks = document.querySelectorAll('.profiles a[data-perfil-nome]');

profileLinks.forEach((link) => {
    link.addEventListener('click', () => {
        const nome = link.dataset.perfilNome;
        const imagem = link.dataset.perfilImagem;

        if (nome && imagem) {
            localStorage.setItem('perfilAtivoNome', nome);
            localStorage.setItem('perfilAtivoImagem', imagem);
        }
    });
});
