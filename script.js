const iconeMenu = document.querySelector('#icone-menu');
const menuNavegacao = document.querySelector('.menu-navegacao');

iconeMenu.onclick = () => {
    iconeMenu.classList.toggle('fa-xmark');
    menuNavegacao.classList.toggle('ativo');
};

const seletorTema = document.getElementById('seletor-tema');
const iconeTema = document.querySelector('#icone-tema');

seletorTema.addEventListener('change', () => {
    iconeTema.classList.toggle('fa-sun', seletorTema.checked);
    localStorage.setItem('theme', seletorTema.checked ? 'light' : 'dark');
});

if (localStorage.getItem('theme') === 'light') {
    seletorTema.checked = true;
    iconeTema.classList.add('fa-sun');
};

function shrink() {
    const elements = document.querySelectorAll(".numerada");
    elements.forEach((element, index) => {
        element.classList.add('Shrink');
    });
    document.getElementById('loading-screen').style.display = 'none';
    document.getElementById('grid').style.pointerEvents = 'none';
}

const secoes = document.querySelectorAll('section');
const linksNavegacao = document.querySelectorAll('.barra-navegacao a');


let instanciaTyped;
const btnIdioma = document.querySelector('#btn-idioma');
let idiomaAtual = localStorage.getItem('lang') || 'pt';

const definirIdioma = (idioma) => {
    const elementos = document.querySelectorAll('[data-key]');
    elementos.forEach(elemento => {
        const chave = elemento.getAttribute('data-key');
        if (traducoes[idioma] && traducoes[idioma][chave]) {
            elemento.innerHTML = traducoes[idioma][chave];
        }
    });

    document.documentElement.setAttribute('lang', idioma === 'pt' ? 'pt-BR' : 'en');

    atualizarTextosTyped(idioma);
};

const aplicarEstiloBotaoIdioma = (idioma) => {
    if (idioma === 'en') {
        btnIdioma.classList.add('en');
    } else {
        btnIdioma.classList.remove('en');
    }
};

const atualizarTextosTyped = (idioma) => {
    if (instanciaTyped) {
        instanciaTyped.destroy();
    }

    const novosTextos = idioma === 'pt'
        ? ['Desenvolvedor Web', 'Estudante de TI', 'Entusiasta de Tecnologia']
        : ['Web Developer', 'IT Student', 'Tech Enthusiast'];

    instanciaTyped = new Typed('.texto-alternado', {
        strings: novosTextos,
        typeSpeed: 100,
        backSpeed: 100,
        backDelay: 1000,
        loop: true
    });
};

btnIdioma.addEventListener('click', () => {
    idiomaAtual = idiomaAtual === 'pt' ? 'en' : 'pt';
    localStorage.setItem('lang', idiomaAtual);
    aplicarEstiloBotaoIdioma(idiomaAtual);
    definirIdioma(idiomaAtual);
});

document.addEventListener('DOMContentLoaded', () => {
    aplicarEstiloBotaoIdioma(idiomaAtual);
    definirIdioma(idiomaAtual);
    configurarModoArcade();

    const campoTelefone = document.querySelector('#telefone');
    if (campoTelefone) {
        campoTelefone.addEventListener('input', aplicarMascaraTelefone);
    }
});



const aplicarMascaraTelefone = (evento) => {
    const input = evento.target;
    let valor = input.value.replace(/\D/g, "");
    valor = valor.substring(0, 11);

    if (valor.length > 10) {
        valor = valor.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
    } else if (valor.length > 6) {
        valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
    } else if (valor.length > 2) {
        valor = valor.replace(/^(\d{2})(\d*)$/, "($1) $2");
    }
    input.value = valor;
};