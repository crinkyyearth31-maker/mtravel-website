window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");

  if(window.scrollY > 50){
    nav.style.background = "#ffffff";
  }else{
    nav.style.background = "#ffffff";
  }

  const hero = document.querySelector(".hero");

const images = [
  "images/hero.jpg",
  "images/group.jpg.jpeg",
  "images/private.jpg.jpeg"
];

let index = 0;

setInterval(() => {
  index = (index + 1) % images.length;
  hero.style.backgroundImage = `url('${images[index]}')`;
}, 5000);
});

document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const packageName = document.getElementById("package").value;
    const message = document.getElementById("message").value;

    const text = `Assalamualaikum, saya ingin bertanya mengenai pakej.

Nama: ${name}
No Telefon: ${phone}
Pakej: ${packageName}
Mesej: ${message}`;

    window.open(`https://wa.me/60126766471?text=${encodeURIComponent(text)}`, "_blank");
});