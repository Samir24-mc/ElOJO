// ========================
// DATOS DEL SUPERVISOR
// ========================
const supervisor = {
  dni: "74190232",
  nombre: "Samir Mallqui",
  password: "Mallquis"
};

// ========================
// ELEMENTOS DEL DOM
// ========================
const loginSection = document.getElementById("loginSection");
const panel = document.getElementById("panel");
const loginError = document.getElementById("loginError");

// ========================
// LOGIN FUNCIONAL
// ========================
document.getElementById("btnLogin").addEventListener("click", () => {
  const dni = document.getElementById("dni").value.trim();
  const nombre = document.getElementById("nombre").value.trim();
  const password = document.getElementById("password").value.trim();

  if (dni === supervisor.dni && nombre === supervisor.nombre && password === supervisor.password) {
    loginSection.style.display = "none";
    panel.style.display = "block";
    cargarEmergencias();
  } else {
    loginError.textContent = "DNI, nombre o contraseña incorrectos";
  }
});

// ========================
// SIMULACIÓN DE EMERGENCIAS
// ========================
let emergencias = [
  {
    id: 1,
    tipo: "Robo",
    descripcion: "Robo en la esquina",
    estado: "En proceso",
    ubicacion: "Av. Principal 123",
    lat: -12.0464,
    lng: -77.0428,
    detalles: "Un sujeto sustrajo objetos de valor de un transeúnte. Patrulla en camino."
  },
  {
    id: 2,
    tipo: "Incendio",
    descripcion: "Incendio en edificio",
    estado: "En proceso",
    ubicacion: "Calle Secundaria 456",
    lat: -12.0450,
    lng: -77.0300,
    detalles: "Fuego visible en el tercer piso. Se envió unidad de bomberos."
  }
];

// ========================
// FUNCION CARGAR EMERGENCIAS
// ========================
function cargarEmergencias() {
  const lista = document.getElementById("emergenciasList");
  lista.innerHTML = "";

  emergencias.forEach(e => {
    const div = document.createElement("div");
    div.className = "emergencia-item";
    div.innerHTML = `
      <strong>Tipo:</strong> ${e.tipo}<br>
      <strong>Descripción:</strong> ${e.descripcion}<br>
      <strong>Ubicación:</strong> ${e.ubicacion || "No disponible"}<br>
      <strong>Estado:</strong> <span id="estado-${e.id}">${e.estado}</span><br>
      <button onclick="marcarResuelta(${e.id})">Marcar como resuelta</button>
    `;

    // Al hacer click en todo el div se abre el detalle, excepto si se clickea el botón
    div.addEventListener("click", (event) => {
      if (event.target.tagName !== "BUTTON") {
        mostrarDetalle(e.id);
      }
    });

    lista.appendChild(div);
  });
}

// ========================
// FUNCION MARCAR EMERGENCIA RESUELTA
// ========================
function marcarResuelta(id) {
  const emergencia = emergencias.find(e => e.id === id);
  if (emergencia) {
    emergencia.estado = "Resuelta";
    document.getElementById(`estado-${id}`).textContent = "Resuelta";
  }
}

// ========================
// FUNCION MOSTRAR DETALLE CON MINIMAPA
// ========================
function mostrarDetalle(id) {
  const emergencia = emergencias.find(e => e.id === id);
  if (!emergencia) return;

  // Crear ventana de detalle
  const detalleDiv = document.createElement("div");
  detalleDiv.id = "detalleEmergencia";
  detalleDiv.style.position = "fixed";
  detalleDiv.style.top = "0";
  detalleDiv.style.left = "0";
  detalleDiv.style.width = "100%";
  detalleDiv.style.height = "100%";
  detalleDiv.style.backgroundColor = "rgba(0,0,0,0.7)";
  detalleDiv.style.display = "flex";
  detalleDiv.style.justifyContent = "center";
  detalleDiv.style.alignItems = "center";
  detalleDiv.style.zIndex = "9999";

  detalleDiv.innerHTML = `
    <div style="background:#fff; padding:20px; border-radius:12px; width:90%; max-width:500px; position:relative;">
      <h3>Detalle Emergencia</h3>
      <p><strong>Tipo:</strong> ${emergencia.tipo}</p>
      <p><strong>Descripción:</strong> ${emergencia.descripcion}</p>
      <p><strong>Ubicación:</strong> ${emergencia.ubicacion || "No disponible"}</p>
      <p><strong>Estado:</strong> <span id="estado-detalle">${emergencia.estado}</span></p>
      <p><strong>Detalles Adicionales:</strong> ${emergencia.detalles || "No hay más información disponible"}</p>
      
      <div id="mapDetalle" style="height:250px; margin:15px 0; border-radius:8px;"></div>

      <button id="resueltaDetalle" style="background:#00796b; color:white; padding:8px 15px; border:none; border-radius:8px;">Marcar como resuelta</button>
      <button id="verMenuDetalle" style="background:#1565c0; color:white; padding:8px 15px; border:none; border-radius:8px; margin-left:10px;">Ver menú de emergencia</button>
      <button id="cerrarDetalle" style="background:#c62828; color:white; padding:8px 15px; border:none; border-radius:8px; margin-left:10px;">Cerrar</button>
    </div>
  `;
  document.body.appendChild(detalleDiv);

  // Inicializar mini mapa
  if (emergencia.lat && emergencia.lng) {
    const map = L.map('mapDetalle').setView([emergencia.lat, emergencia.lng], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);
    L.marker([emergencia.lat, emergencia.lng]).addTo(map).bindPopup(emergencia.tipo).openPopup();
  } else {
    document.getElementById("mapDetalle").innerHTML = "<p>Ubicación no disponible</p>";
  }

  // Botones funcionales
  document.getElementById("resueltaDetalle").addEventListener("click", () => {
    marcarResuelta(id);
    document.getElementById("estado-detalle").textContent = "Resuelta";
  });

  document.getElementById("cerrarDetalle").addEventListener("click", () => {
    detalleDiv.remove();
  });

  // NUEVA FUNCIÓN: abrir submenú detallado
  document.getElementById("verMenuDetalle").addEventListener("click", () => {
    mostrarMenuEmergencia(emergencia);
  });
}

// ========================
// NUEVA FUNCION: MENÚ DETALLADO DE EMERGENCIA
// ========================
function mostrarMenuEmergencia(emergencia) {
  const menuDiv = document.createElement("div");
  menuDiv.id = "menuEmergencia";
  menuDiv.style.position = "fixed";
  menuDiv.style.top = "0";
  menuDiv.style.left = "0";
  menuDiv.style.width = "100%";
  menuDiv.style.height = "100%";
  menuDiv.style.backgroundColor = "rgba(0,0,0,0.8)";
  menuDiv.style.display = "flex";
  menuDiv.style.justifyContent = "center";
  menuDiv.style.alignItems = "center";
  menuDiv.style.zIndex = "10000";

  menuDiv.innerHTML = `
    <div style="background:white; padding:25px; border-radius:12px; width:90%; max-width:550px;">
      <h2>Panel de Control de Emergencia</h2>
      <p><strong>ID:</strong> ${emergencia.id}</p>
      <p><strong>Tipo:</strong> ${emergencia.tipo}</p>
      <p><strong>Descripción:</strong> ${emergencia.descripcion}</p>
      <p><strong>Ubicación:</strong> ${emergencia.ubicacion}</p>
      <p><strong>Estado actual:</strong> ${emergencia.estado}</p>
      <p><strong>Detalles:</strong> ${emergencia.detalles}</p>
      <div id="miniMapa" style="height:250px; margin:15px 0; border-radius:8px;"></div>
      <button id="cerrarMenuEmergencia" style="background:#c62828; color:white; padding:10px 20px; border:none; border-radius:8px;">Cerrar menú</button>
    </div>
  `;
  document.body.appendChild(menuDiv);

  // Inicializar mapa dentro del menú
  if (emergencia.lat && emergencia.lng) {
    const map = L.map('miniMapa').setView([emergencia.lat, emergencia.lng], 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);
    L.marker([emergencia.lat, emergencia.lng]).addTo(map).bindPopup(emergencia.tipo).openPopup();
  } else {
    document.getElementById("miniMapa").innerHTML = "<p>Ubicación no disponible</p>";
  }

  document.getElementById("cerrarMenuEmergencia").addEventListener("click", () => {
    menuDiv.remove();
  });
}
