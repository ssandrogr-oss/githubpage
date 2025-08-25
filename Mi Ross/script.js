const messages = [
    "Sabía que presionarias eso, estás segura?",
    "Totalmente segura?",
    "Prueba de nuevo",
    "Mi Roooooos, esa no es la respuesta",
    "Piénsalo!",
    "Estaré tiste",
    "Mi Ross, presiona el sí, pofavo",
    "me pondré muy tite",
    "está bien presiona el no",
    "es broma te amo mucho ❤️"
];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}