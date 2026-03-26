// Typing animation
const text = ["Frontend Developer", "DevOps Engineer", "Creative Coder"];
let i = 0, j = 0, current = "", deleting = false;

function type() {
  if (i < text.length) {
    if (!deleting) {
      current = text[i].substring(0, j++);
    } else {
      current = text[i].substring(0, j--);
    }

    document.getElementById("typing").textContent = current;

    if (j === text[i].length) deleting = true;
    if (j === 0) {
      deleting = false;
      i++;
    }
  }
  setTimeout(type, 100);
}
type();

// Smooth scroll
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

// Dynamic projects
const projects = [
  { name: "Portfolio Site", img: "https://via.placeholder.com/300" },
  { name: "Docker App", img: "https://via.placeholder.com/300" },
  { name: "JS Game", img: "https://via.placeholder.com/300" }
];

const container = document.getElementById("projectList");

projects.forEach(p => {
  container.innerHTML += `
    <div class="card">
      <h3>${p.name}</h3>
      <img src="${p.img}" width="100%">
    </div>
  `;
});