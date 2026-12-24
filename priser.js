// RITAR UT PRISLISTAN från arrayerna services och extras i tjanster.js
// Samma mönster som i varukorgen: loopa arrayen, bygg element, append.

const priceList = document.querySelector("#priceList");
const extraList = document.querySelector("#extraList");

// Gör 1045 till "1 045 kr". Används av båda listorna.
function formatPrice(price) {
    return price.toLocaleString("sv-SE") + " kr";
}

// PAKETEN
function renderPrices() {
    priceList.textContent = "";

    services.forEach((service) => {
        const item = document.createElement("article");
        item.classList.add("priceItem");
        item.id = service.id; // gör att man kan länka till priser.html#silvertvatt

        // Vänster sida: namn, pris och knapp
        const side = document.createElement("div");
        side.classList.add("priceSide");

        const name = document.createElement("h2");
        name.textContent = service.name;

        const price = document.createElement("p");
        price.classList.add("price");
        price.textContent = formatPrice(service.price);

        
        side.append(name, price);

        // Höger sida: en <li> för varje sak som ingår
        const includes = document.createElement("ul");
        includes.classList.add("priceIncludes");

        service.includes.forEach((include) => {
            const li = document.createElement("li");
            li.textContent = include;
            includes.append(li);
        });

        item.append(side, includes);
        priceList.append(item);
    });
}

// TILLÄGGSTJÄNSTERNA
function renderExtras() {
    extraList.textContent = "";

    extras.forEach((extra) => {
        const li = document.createElement("li");

        const text = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = extra.name;
        text.append(name);

        // Alla tillägg har inte en beskrivning
        if (extra.description) {
            const description = document.createElement("p");
            description.textContent = extra.description;
            text.append(description);
        }

        const price = document.createElement("p");
        price.classList.add("extraPrice");
        price.textContent = formatPrice(extra.price);

        if (extra.from) {
            price.textContent = "Från " + price.textContent;
        }

        li.append(text, price);
        extraList.append(li);
    });
}

renderPrices();
renderExtras();

// Kom man hit via t.ex. priser.html#silvertvatt? Listan fanns inte när sidan
// laddades, så vi scrollar dit själva efteråt.
if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) {
        target.scrollIntoView();
    }
}