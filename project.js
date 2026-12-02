document.getElementById("y").textContent = new Date().getFullYear();

const projects = {
  citafacil: {
    type: "PROYECTO FULL STACK · WEB Y MÓVIL",
    title: "CitaFácil",
    summary: "Plataforma completa para reservar, administrar y sincronizar citas desde navegador y Android.",
    url: "citafacil / sistema completo",
    tags: ["Java", "Kotlin", "Spring Boot", "MySQL", "Android"],
    metricOne: "Web",
    metricTwo: "Móvil",
    metricThree: "Activo",
    description: "CitaFácil nace para simplificar la relación entre negocios y clientes. Centraliza horarios disponibles, reservas y confirmaciones en una experiencia accesible desde web y móvil.",
    features: [
      ["Reserva en línea", "Selección visual de horarios disponibles y confirmación inmediata."],
      ["Gestión de agenda", "Administración de citas, estados y disponibilidad del negocio."],
      ["Multiusuario", "Experiencias diferenciadas para clientes y administradores."],
      ["Sincronización", "La misma información disponible en la aplicación web y móvil."]
    ],
    stack: ["Java", "Kotlin", "Spring Boot", "MySQL", "Android", "HTML / CSS / JS"],
    actions: [
      ["Ver código web", "https://github.com/JuanArias777/CitaFacil-web"],
      ["Ver aplicación", "https://github.com/JuanArias777/CitaFacil-app"]
    ]
  },
  auth: {
    type: "API REST · AUTENTICACIÓN",
    title: "CitaFácil Auth API",
    summary: "Servicio backend para registro, inicio de sesión y protección de recursos con usuarios y roles.",
    url: "api / autenticación",
    tags: ["Java", "Spring Boot", "MySQL", "JWT"],
    metricOne: "REST",
    metricTwo: "Segura",
    metricThree: "API",
    description: "API central de autenticación desarrollada para apoyar los productos CitaFácil. Separa la gestión de identidades de la lógica de cada aplicación y facilita el acceso controlado a sus recursos.",
    features: [
      ["Registro seguro", "Creación y validación de cuentas de usuario."],
      ["Inicio de sesión", "Autenticación central para clientes web y Android."],
      ["Gestión de roles", "Base para permisos y operación diferenciada."],
      ["Persistencia", "Datos estructurados y protegidos mediante MySQL."]
    ],
    stack: ["Java", "Spring Boot", "JDBC", "MySQL", "REST", "Git"],
    actions: [
      ["Abrir repositorio", "https://github.com/JuanArias777/CitaFacil_API_Auth"]
    ]
  },
  gestor: {
    type: "PROYECTO FUTURO · EN DISEÑO",
    title: "Gestor de Servicios",
    summary: "Panel integral para administrar clientes, servicios, citas e indicadores comerciales.",
    url: "gestor / concepto",
    tags: ["En desarrollo", "Web", "API", "Dashboard"],
    metricOne: "Panel",
    metricTwo: "Propuesta",
    metricThree: "Pronto",
    description: "Proyecto futuro orientado a centralizar la operación de negocios que ofrecen servicios recurrentes. El objetivo es combinar administración, seguimiento comercial y disponibilidad en una sola interfaz.",
    features: [
      ["Panel operativo", "Información clave organizada para una toma de decisiones rápida."],
      ["Gestión de clientes", "Historial, datos de contacto y servicios asociados."],
      ["Reportes", "Indicadores sobre actividad, reservas y rendimiento."],
      ["Arquitectura adaptable", "Diseñado para crecer desde un producto web hacia móvil."]
    ],
    stack: ["Java", "Spring Boot", "JavaScript", "MySQL", "Android", "Diseño UX"],
    actions: [
      ["Volver al portafolio", "index.html#proyecto"]
    ]
  }
};

const key = new URLSearchParams(window.location.search).get("project") || "citafacil";
const project = projects[key] || projects.citafacil;

document.title = `${project.title} — Juan Arias`;
document.getElementById("detail-type").textContent = project.type;
document.getElementById("detail-title").textContent = project.title;
document.getElementById("detail-summary").textContent = project.summary;
document.getElementById("detail-url").textContent = project.url;
document.getElementById("detail-metric-one").textContent = project.metricOne;
document.getElementById("detail-metric-two").textContent = project.metricTwo;
document.getElementById("detail-metric-three").textContent = project.metricThree;
document.getElementById("detail-description").textContent = project.description;

document.getElementById("detail-tags").innerHTML = project.tags.map((tag) =>
  `<span>${tag}</span>`
).join("");

document.getElementById("detail-features").innerHTML = project.features.map(([title, text], index) =>
  `<article><span>0${index + 1}</span><h3>${title}</h3><p>${text}</p></article>`
).join("");

document.getElementById("detail-stack").innerHTML = project.stack.map((item) =>
  `<span>${item}</span>`
).join("");

const actionMarkup = project.actions.map(([label, url]) =>
  `<a class="button ${label.includes("código") || label.includes("repositorio") ? "button-light" : "button-primary"}" href="${url}" ${url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${label} <span>↗</span></a>`
).join("");

document.getElementById("detail-actions").innerHTML = actionMarkup;
document.getElementById("detail-footer-actions").innerHTML = actionMarkup;
