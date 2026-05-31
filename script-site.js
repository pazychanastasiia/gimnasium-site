// Сайт Гімназія майбутнього

console.log("Сайт успішно завантажено!");

// Виділення активної сторінки в меню

const menuLinks = document.querySelectorAll(".menu a");

menuLinks.forEach(link => {
    if (link.href === window.location.href) {
        link.style.fontWeight = "bold";
        link.style.borderBottom = "2px solid #000000";
    }
});