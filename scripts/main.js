
const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {
  card.style.opacity = 0;
  card.style.transform = "translateY(20px)";

  setTimeout(() => {
    card.style.transition = "all 0.6s ease";
    card.style.opacity = 1;
    card.style.transform = "translateY(0)";
  }, index * 200);
});

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transition = "transform 0.2s ease";
    card.style.transform = "scale(1.07)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});

const header = document.querySelector("header h1");
header.style.opacity = 0;
header.style.transform = "translateY(-20px)";
setTimeout(() => {
  header.style.transition = "all 0.7s ease";
  header.style.opacity = 1;
  header.style.transform = "translateY(0)";
}, 200);

console.log("👋 Salom, Javohir! JS darslaringni bir joyda to‘plaganing ajoyib!");
console.log("💡 Maslahat: Har bir sahifada o‘zing kod yoz, natijani console’da ko‘r.");
