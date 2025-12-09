const listaTareas = document.getElementById("tareas");
const cargando = document.getElementById("cargando");
const mensaje = document.getElementById("mensaje");
const formulario = document.getElementById("tareaForm");

// =========================
// 1. Cargar tareas (GET)
// =========================

async function cargarTareas() {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=10");
    const tareas = await respuesta.json();

    // 10 títulos reales, NO repetidos
    const titulosReales = [
      "Proyecto Web",
      "Tarea Web",
      "Tarea Bases de Datos",
      "Proyecto Bases de Datos",
      "Oracle Bases de Datos",
      "Investigación de UX",
      "Corrección de Proyecto Final",
      "Sprint de Programación",
      "Tarea de Redes",
      "Proyecto de Seguridad Informática"
    ];

    // Reemplazar títulos
    tareas.forEach((t, index) => {
      t.title = titulosReales[index];
    });

    cargando.style.display = "none";

    tareas.forEach(t => mostrarTarea(t));

  } catch (error) {
    cargando.textContent = "Error cargando tareas";
  }
}

cargarTareas();

// =========================
// 2. Mostrar tarea en pantalla
// =========================

function mostrarTarea(tarea) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span class="titulo">${tarea.title}</span>
    <span class="${tarea.completed ? "estado-completada" : "estado-pendiente"}">
      ${tarea.completed ? "✔️ Completada" : "⬛ Pendiente"}
    </span>
  `;
  listaTareas.appendChild(li);
}

// Para las tareas nuevas (al inicio)
function crearElementoTarea(tarea) {
  const li = document.createElement("li");
  li.innerHTML = `
    <span class="titulo">${tarea.title}</span>
    <span class="${tarea.completed ? "estado-completada" : "estado-pendiente"}">
      ${tarea.completed ? "✔️ Completada" : "⬛ Pendiente"}
    </span>
  `;
  return li;
}

// =========================
// 3. Agregar nueva tarea (POST)
// =========================

formulario.addEventListener("submit", async (e) => {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const completada = document.getElementById("completada").checked;

  if (titulo.length < 3) {
    mensaje.textContent = "El título debe tener al menos 3 caracteres";
    mensaje.style.color = "red";
    return;
  }

  const nuevaTarea = {
    title: titulo,
    completed: completada,
    userId: 1
  };

  const respuesta = await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(nuevaTarea)
  });

  const tareaCreada = await respuesta.json();

  listaTareas.prepend(crearElementoTarea(tareaCreada));

  mensaje.textContent = "Tarea agregada con éxito";
  mensaje.style.color = "green";

  formulario.reset();
});
