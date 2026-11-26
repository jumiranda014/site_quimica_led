const slides = [...document.querySelectorAll(".slide")];
const navItems = [...document.querySelectorAll(".nav-item")];
const goButtons = [...document.querySelectorAll("[data-go]")];
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");

let currentSlide = 0;

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  navItems.forEach((item, i) => item.classList.toggle("active", i === currentSlide));

  prevBtn.disabled = currentSlide === 0;
  nextBtn.disabled = currentSlide === slides.length - 1;
  progressBar.style.width = `${((currentSlide + 1) / slides.length) * 100}%`;
  progressText.textContent = `${currentSlide + 1} de ${slides.length}`;

  nav.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

goButtons.forEach(button => {
  button.addEventListener("click", () => showSlide(Number(button.dataset.go)));
});

prevBtn.addEventListener("click", () => showSlide(currentSlide - 1));
nextBtn.addEventListener("click", () => showSlide(currentSlide + 1));

document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") showSlide(currentSlide + 1);
  if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
});

menuToggle.addEventListener("click", () => nav.classList.toggle("open"));

const stepData = [
  {
    number: "ETAPA 01",
    icon: "💧",
    title: "Preparar o papel",
    text: "Preparamos uma mistura de vinagre e sal e usamos essa solução para umedecer os pedaços de papel. O papel fica entre as peças metálicas."
  },
  {
    number: "ETAPA 02",
    icon: "🪙",
    title: "Alternar os metais",
    text: "Montamos camadas alternadas de moeda de cobre, papel umedecido e arruela galvanizada. Repetimos a sequência para formar a pilha."
  },
  {
    number: "ETAPA 03",
    icon: "💡",
    title: "Conectar o LED",
    text: "Ligamos as pontas do LED às extremidades da pilha, respeitando os lados do componente. Quando o circuito fica completo, a corrente pode passar e o LED acende."
  }
];

const stepButtons = [...document.querySelectorAll(".step-button")];
const stepDetail = document.getElementById("stepDetail");

function showStep(index) {
  const step = stepData[index];
  if (!step || !stepDetail) return;

  stepButtons.forEach((button, i) => button.classList.toggle("active", i === index));
  stepDetail.innerHTML = `
    <div class="detail-number">${step.number}</div>
    <div class="detail-icon">${step.icon}</div>
    <h3>${step.title}</h3>
    <p>${step.text}</p>
    <div class="detail-bottom"><span class="detail-status"></span><span>PASSO A PASSO</span></div>
  `;
}

stepButtons.forEach(button => {
  button.addEventListener("click", () => showStep(Number(button.dataset.step)));
});

showSlide(0);
showStep(0);
