// SLIDESHOW MED SWIPER (lånad kod)
//
// Läs om den här:
//   Kom igång:       https://swiperjs.com/get-started
//   Alla val:        https://swiperjs.com/swiper-api
//   Färdiga exempel: https://swiperjs.com/demos

// Den stora slideshowen högst upp. Den byter bild själv.
const heroSwiper = new Swiper(".heroSwiper", {
    loop: true,              // börja om efter sista bilden
    speed: 900,              // hur lång övergången är, i millisekunder
    effect: "fade",          // testa "slide" i stället
    fadeEffect: { crossFade: true },
    autoplay: {
        delay: 5000,                 // 5 sekunder per bild
        disableOnInteraction: false  // fortsätt även efter att man klickat
    },
    pagination: {
        el: ".heroDots",
        clickable: true
    }
});

// Galleriet längre ner. Här bläddrar man själv.
const gallerySwiper = new Swiper(".gallerySwiper", {
    slidesPerView: 1.15,     // en hel bild och en bit av nästa
    spaceBetween: 16,
    navigation: {
        prevEl: ".galleryPrev",
        nextEl: ".galleryNext"
    },
    breakpoints: {
        // från 700px bredd
        700: { slidesPerView: 2.3, spaceBetween: 24 }
    }
});