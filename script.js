// ==========================================================
// INTERACTIVIDAD DEL PORTFOLIO — AXEL IGNACIO FRAGA
// 1. Filtros de proyectos
// 2. Ventana modal con la ficha detallada de cada juego
// 3. Botón para copiar el correo electrónico
// ==========================================================

// 1. FILTROS DE PROYECTOS
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    // Actualiza el botón activo
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    // Muestra u oculta las tarjetas según la categoría
    projectCards.forEach((card) => {
      const categories = card.dataset.categories.split(" ");
      const shouldShow =
        selectedFilter === "all" || categories.includes(selectedFilter);

      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

// 2. FICHA DETALLADA (MODAL) DE CADA JUEGO
const projectDetails = {
  timeops: {
    genre: "ROGUELITE · SHOOTER TOP-DOWN 2D · UNITY",
    title: "Time-Ops",
    description:
      "Shooter top-down 2D en pixel art con estructura roguelite, pensado para ofrecer acción arcade y destructiva. Incorpora sinergias entre objetos, mejoras de equipamiento y generación procedural de niveles para que cada partida sea distinta.",
    contributions: [
      "Decisiones de Game Design: ritmo arcade, sinergias entre objetos y progresión de mejoras.",
      "Level Design: diseño orientado a niveles procedurales y rejugabilidad.",
      "Programación en Unity para apoyar la implementación de mecánicas."
    ],
    link: "https://gvice-studio.itch.io/timeops",
    linkLabel: "Jugar en itch.io ↗"
  },
  sneaky: {
    genre: "SIGILO & INFILTRACIÓN · TOP-DOWN 2D · UNITY",
    title: "Sneaky Thief",
    description:
      "Shooter top-down 2D en pixel art de sigilo e infiltración con una propuesta inspirada en Hotline Miami. El foco está puesto en leer el escenario, evadir enemigos y encontrar las mejores rutas posibles.",
    contributions: [
      "Decisiones de Game Design enfocadas en la tensión del sigilo y el riesgo-recompensa.",
      "Level Design: creación de escenarios con múltiples rutas de infiltración y evasión.",
      "Programación en Unity para el comportamiento y flujo del juego."
    ],
    link: "https://github.com/petoker/juego-tp",
    linkLabel: "Ver repositorio en GitHub ↗"
  },
  pelota: {
    genre: "NOVELA VISUAL · NARRATIVA · REN'PY",
    title: "La pelota no se mancha",
    description:
      "Novela visual desarrollada en Ren'Py que adapta el clásico Oliver Twist de Charles Dickens a los barrios bajos de Buenos Aires. Seguimos a Ulises, un joven que sueña con llegar a primera división en el fútbol argentino mientras atraviesa distintos conflictos.",
    contributions: [
      "Diseño narrativo completo y adaptación de la obra original al contexto argentino.",
      "Creación de fichas detalladas de personajes y arcos dramáticos.",
      "Escritura del guion literario y del guion técnico para su implementación en Ren'Py."
    ],
    link: "https://github.com/petoker/LaPelotaNoSeMancha",
    linkLabel: "Ver repositorio en GitHub ↗"
  }
};

const modal = document.getElementById("project-modal");
const modalGenre = document.getElementById("modal-genre");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalContributions = document.getElementById("modal-contributions");
const modalLink = document.getElementById("modal-link");

function openModal(projectKey) {
  const data = projectDetails[projectKey];
  if (!data) return;

  modalGenre.textContent = `// ${data.genre}`;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.description;
  modalLink.href = data.link;
  modalLink.textContent = data.linkLabel;

  modalContributions.innerHTML = "";
  data.contributions.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalContributions.appendChild(li);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-project]").forEach((btn) => {
  btn.addEventListener("click", () => openModal(btn.dataset.project));
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

// 3. COPIAR CORREO AL PORTAPAPELES
const copyEmailBtn = document.getElementById("copy-email-btn");
const email = "axelfraga08@gmail.com";

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      const originalText = copyEmailBtn.textContent;
      copyEmailBtn.textContent = "¡Correo copiado!";
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
      }, 2000);
    } catch {
      copyEmailBtn.textContent = email;
    }
  });
}
