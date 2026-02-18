const images = [
  "images/about3.jpg", // image 1 src here
  "images/about1.jpeg", // image 2 src here
  "images/about2.jpg"  // image 3 src here
];

const texts = [
"Harvest Wave is a premium exporter dedicated to bringing the authentic essence of Kerala—the Spice Garden of India to the global market. Rooted in the fertile lands between the Western Ghats and the Arabian Sea, we specialize in sourcing, processing, and delivering the finest spices, grains, and organic foods with an unwavering commitment to purity and freshness. By blending centuries-old farming traditions with modern quality standards, we ensure that every pack of our sustainably sourced cardamom, pepper, and pulses celebrates the true, wholesome taste of India.",
"Harvest Wave is a premium exporter dedicated to bringing the authentic essence of Kerala—the Spice Garden of India to the global market. Rooted in the fertile lands between the Western Ghats and the Arabian Sea, we specialize in sourcing, processing, and delivering the finest spices, grains, and organic foods with an unwavering commitment to purity and freshness. By blending centuries-old farming traditions with modern quality standards, we ensure that every pack of our sustainably sourced cardamom, pepper, and pulses celebrates the true, wholesome taste of India.",
"Harvest Wave is a premium exporter dedicated to bringing the authentic essence of Kerala—the Spice Garden of India to he global market. Rooted in the fertile lands between the Western Ghats and the Arabian Sea, we specialize in sourcing, processing, and delivering the finest spices, grains, and organic foods with an unwavering commitment to purity and freshness. By blending centuries-old farming traditions with modern quality standards, we ensure that every pack of our sustainably sourced cardamom, pepper, and pulses celebrates the true, wholesome taste of India."
];

let index = 0;

const img = document.getElementById("aboutImage");
const text = document.getElementById("textContent");
const textBox = document.getElementById("aboutText");

img.src = images[0];

setInterval(() => {
  img.classList.add("fade-out");
  textBox.classList.add(index % 2 === 0 ? "slide-left" : "slide-right");

  setTimeout(() => {
    index = (index + 1) % images.length;
    img.src = images[index];
    text.innerText = texts[index];

    img.classList.remove("fade-out");
    img.classList.add("fade-in");

    textBox.classList.remove("slide-left", "slide-right");
  }, 1000);

}, 4000);



document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("readMoreBtn");
  const para = document.getElementById("textContent");

  if (!btn || !para) return;

  btn.addEventListener("click", function () {
    para.classList.toggle("expanded");

    btn.textContent = para.classList.contains("expanded")
      ? "Read less"
      : "Read more";
  });
});


//<script>
document.addEventListener("DOMContentLoaded", function () {
  const promiseRow = document.querySelector(".promise-row");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        promiseRow.classList.add("show");
      }
    });
  }, { threshold: 0.3 });

  observer.observe(promiseRow);
});


//contact//

