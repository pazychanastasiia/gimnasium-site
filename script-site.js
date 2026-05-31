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

// Привітання в консолі

const hour = new Date().getHours();

if (hour < 12) {
    console.log("Доброго ранку!");
} else if (hour < 18) {
    console.log("Добрий день!");
} else {
    console.log("Добрий вечір!");
}