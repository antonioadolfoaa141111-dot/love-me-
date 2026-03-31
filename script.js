const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const question = document.getElementById('question');
const mainImage = document.getElementById('main-image');

const phrases = [
    "No",
    "¿Estás segura?",
    "Piénsalo bien...",
    "¡Por favor!",
    "Voy a llorar...",
    "Me romperás el corazón",
    "¡Di que sí!",
    "Ok, ya no te pregunto... ¡Mentira! Di que sí"
];

let count = 0;

noBtn.addEventListener('click', () => {
    count++;
    const index = Math.min(count, phrases.length - 1);
    noBtn.innerText = phrases[index];

    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    const newSize = currentSize * 1.5;
    
    yesBtn.style.fontSize = newSize + 'px';
    yesBtn.style.padding = (newSize * 0.5) + 'px ' + newSize + 'px';
});

yesBtn.addEventListener('click', () => {
    question.innerText = "¡SIII! Sabía que dirías que sí yo tambien te amo mucho enana ❤️";
    mainImage.src = "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"; 
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
});