// HÄR ÄNDRAR DU PRISER, TEXTER OCH BILDER
//
// Nytt paket: kopiera ett helt objekt { ... }, klistra in det sist i arrayen
//             och ändra texten. Glöm inte kommat mellan objekten.
// Ny bild:    lägg filen i mappen "bilder" och skriv filnamnet i image.
// Priset:     skriv bara siffror, utan mellanslag och utan "kr".

// PAKETEN
const services = [
    {
        id: "bronstvatt",
        name: "Bronstvätt",
        image: "rekond.jpg",
        alt: "Tvättskum på grön lack",
        price: 1045,
        includes: [
            "Kallavfettning",
            "Alkalisk avfettning",
            "Handtvätt",
            "Grundlig dammsugning",
            "Rengöring av mattor",
            "Rengöring och avtorkning av samtliga invändiga paneler",
            "Rengöring av fönster"
        ]
    },
    {
        id: "silvertvatt",
        name: "Silvertvätt",
        image: "interior.jpg",
        alt: "Mörkt läder med gula sömmar",
        price: 2245,
        includes: [
            "Kallavfettning",
            "Alkalisk avfettning",
            "Handtvätt",
            "Motortvätt",
            "Dammsugning",
            "Rengöring av mattor",
            "Rengöring och avtorkning av samtliga invändiga paneler",
            "Rengöring av fönster",
            "Klädseltvätt (tygsäten) eller rengöring och läderbehandling (lädersäten)",
            "Luktbehandling av kupén (Vehicle Deodorizer)"
        ]
    },
    {
        id: "guldtvatt",
        name: "Guldtvätt",
        image: "polering.jpg",
        alt: "Repig lack bredvid polerad lack",
        price: 4745,
        includes: [
            "Kallavfettning",
            "Alkalisk avfettning",
            "Handtvätt",
            "Motortvätt",
            "Dammsugning",
            "Rengöring av mattor",
            "Rengöring och avtorkning av samtliga invändiga paneler",
            "Rengöring av fönster",
            "Klädseltvätt (tygsäten) eller rengöring och läderbehandling (lädersäten)",
            "Luktbehandling av kupén (Vehicle Deodorizer)",
            "Oxidborttagning",
            "Flygrostborttagning",
            "Enstegspolering av lacken"
        ]
    },
    {
        id: "diamanttvatt",
        name: "Diamanttvätt",
        image: "keramiskt-skydd.jpg",
        alt: "Vattendroppar på blank lack",
        price: 6745,
        includes: [
            "Allt som ingår i Guldtvätt",
            "3-årigt keramiskt lackskydd"
        ]
    }
];

// TILLÄGGSTJÄNSTER
// from: true skriver "Från" framför priset
const extras = [
    {
        name: "Borttagning av djurhår",
        description: "",
        price: 499,
        from: true
    },
    {
        name: "Extra smutsig bil",
        description: "Tillägg vid kraftigare nedsmutsning som kräver extra arbetstid.",
        price: 499,
        from: false
    }
];