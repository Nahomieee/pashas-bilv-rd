// HAMBURGARMENYN (används på alla sidor)

const menuButton = document.querySelector(".menuButton");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
    // toggle lägger till klassen om den saknas och tar bort den om den finns.
    // Den svarar true om klassen lades till, alltså om menyn är öppen nu.
    const isOpen = nav.classList.toggle("open");

    // Samma klass på knappen gör strecken till ett kryss (se style.css)
    menuButton.classList.toggle("open", isOpen);

    // Berättar för skärmläsare om menyn är öppen
    menuButton.setAttribute("aria-expanded", isOpen);
});