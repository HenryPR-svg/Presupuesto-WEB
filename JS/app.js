// ========== CLASES ==========

class Dato {
  constructor(descripcion, valor) {
    this._descripcion = descripcion;
    this._valor = valor;
  }

  get descripcion() {
    return this._descripcion;
  }

  set descripcion(descripcion) {
    this._descripcion = descripcion;
  }

  get valor() {
    return this._valor;
  }

  set valor(valor) {
    this._valor = valor;
  }
}

class Ingreso extends Dato {
  static contadorIngresos = 0;

  constructor(descripcion, valor) {
    super(descripcion, valor);
    this._id = ++Ingreso.contadorIngresos;
  }

  get id() {
    return this._id;
  }
}

class Egreso extends Dato {
  static contadorEgresos = 0;

  constructor(descripcion, valor) {
    super(descripcion, valor);
    this._id = ++Egreso.contadorEgresos;
  }

  get id() {
    return this._id;
  }

  calcularPorcentaje(totalIngresos) {
    if (totalIngresos > 0) {
      return ((this._valor / totalIngresos) * 100).toFixed(2);
    }
    return 0;
  }
}

// ========== DATOS DE LA APLICACIÓN ==========

const ingresos = [
  new Ingreso("Salario 1", 400.0),
  new Ingreso("Salario 2", 400.0),
];

const egresos = [
  new Egreso("Supermercado", 200.0),
  new Egreso("Servicios básicos", 100.0),
];

// ========== FUNCIÓN PARA OBTENER MES Y AÑO ==========

const obtenerMesAnio = () => {
  const fecha = new Date();
  const meses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  return {
    mes: meses[fecha.getMonth()],
    anio: fecha.getFullYear(),
  };
};

// ========== FUNCIONES DE CÁLCULO ==========

const totalIngresos = () => {
  let totalIngreso = 0;
  for (let ingreso of ingresos) {
    totalIngreso += ingreso.valor;
  }
  return totalIngreso;
};

const totalEgresos = () => {
  let totalEgreso = 0;
  for (let egreso of egresos) {
    totalEgreso += egreso.valor;
  }
  return totalEgreso;
};

const calcularPresupuesto = () => {
  return totalIngresos() - totalEgresos();
};

const calcularPorcentajeEgresos = () => {
  const ingresoTotal = totalIngresos();
  const egresoTotal = totalEgresos();

  if (ingresoTotal > 0) {
    return ((egresoTotal / ingresoTotal) * 100).toFixed(0);
  }
  return 0;
};

// ========== FORMATO DE MONEDA ==========

const formatoMoneda = (valor) => {
  return valor.toFixed(2);
};

const formatoSigno = (tipo, valor) => {
  return tipo === "ingreso"
    ? `+ ${formatoMoneda(valor)}`
    : `- ${formatoMoneda(valor)}`;
};

// ========== ACTUALIZAR INTERFAZ ==========

const actualizarEncabezado = () => {
  // Actualizar presupuesto disponible
  const presupuesto = calcularPresupuesto();
  const presupuestoElemento = document.getElementById("Presupuesto");
  presupuestoElemento.textContent = formatoSigno(
    presupuesto >= 0 ? "ingreso" : "egreso",
    Math.abs(presupuesto)
  );

  // Actualizar total ingresos
  const ingresosElemento = document.getElementById("ingresos");
  ingresosElemento.textContent = formatoSigno("ingreso", totalIngresos());

  // Actualizar total egresos
  const egresosElemento = document.getElementById("egresos");
  egresosElemento.textContent = formatoSigno("egreso", totalEgresos());

  // Actualizar porcentaje
  const porcentajeElemento = document.getElementById("porcentaje");
  const porcentaje = calcularPorcentajeEgresos();

  if (porcentaje > 0) {
    porcentajeElemento.textContent = porcentaje + "%";
  } else {
    porcentajeElemento.textContent = "---";
  }
};

const actualizarMesAnio = () => {
  const { mes, anio } = obtenerMesAnio();
  document.getElementById("mes").textContent = mes;
  document.getElementById("anio").textContent = anio;
};

const cargarEncabezado = () => {
  actualizarMesAnio();
  actualizarEncabezado();
};

// ========== MOSTRAR LISTAS ==========

const crearIngresoHTML = (ingreso) => {
  let ingresoHTML = `
        <div class="elemento" id="ingreso-${ingreso.id}">
            <div class="elemento__descripcion">${ingreso.descripcion}</div>
            <div class="elemento__valor">${formatoSigno(
              "ingreso",
              ingreso.valor
            )}</div>
            <button class="elemento__eliminar" onclick="eliminarIngreso(${
              ingreso.id
            })">
                <ion-icon name="close-circle-outline"></ion-icon>
            </button>
        </div>
    `;
  return ingresoHTML;
};

const crearEgresoHTML = (egreso) => {
  let egresoHTML = `
        <div class="elemento" id="egreso-${egreso.id}">
            <div class="elemento__descripcion">${egreso.descripcion}</div>
            <div class="elemento__valor">${formatoSigno(
              "egreso",
              egreso.valor
            )}</div>
            <div class="elemento__porcentaje">${egreso.calcularPorcentaje(
              totalIngresos()
            )}%</div>
            <button class="elemento__eliminar" onclick="eliminarEgreso(${
              egreso.id
            })">
                <ion-icon name="close-circle-outline"></ion-icon>
            </button>
        </div>
    `;
  return egresoHTML;
};

const cargarIngresos = () => {
  let ingresosHTML = "";
  for (let ingreso of ingresos) {
    ingresosHTML += crearIngresoHTML(ingreso);
  }
  document.getElementById("lista-ingresos").innerHTML = ingresosHTML;
};

const cargarEgresos = () => {
  let egresosHTML = "";
  for (let egreso of egresos) {
    egresosHTML += crearEgresoHTML(egreso);
  }
  document.getElementById("lista-egresos").innerHTML = egresosHTML;
};

const cargarApp = () => {
  cargarEncabezado();
  cargarIngresos();
  cargarEgresos();
};

// ========== ELIMINAR TRANSACCIONES ==========

const eliminarIngreso = (id) => {
  let indiceEliminar = ingresos.findIndex((ingreso) => ingreso.id === id);

  if (indiceEliminar !== -1) {
    ingresos.splice(indiceEliminar, 1);
    cargarEncabezado();
    cargarIngresos();
    cargarEgresos();
  }
};

const eliminarEgreso = (id) => {
  let indiceEliminar = egresos.findIndex((egreso) => egreso.id === id);

  if (indiceEliminar !== -1) {
    egresos.splice(indiceEliminar, 1);
    cargarEncabezado();
    cargarEgresos();
  }
};

// ========== AGREGAR TRANSACCIONES ==========

const agregarDato = () => {
  let forma = document.getElementById("forma");
  let tipo = document.getElementById("tipo").value;
  let descripcion = document.getElementById("descripcion").value;
  let valor = parseFloat(document.getElementById("valor").value);

  if (descripcion !== "" && valor > 0) {
    if (tipo === "ingreso") {
      ingresos.push(new Ingreso(descripcion, valor));
      cargarEncabezado();
      cargarIngresos();
      cargarEgresos();
    } else if (tipo === "egreso") {
      egresos.push(new Egreso(descripcion, valor));
      cargarEncabezado();
      cargarEgresos();
    }

    forma.reset();
  } else {
    alert("Por favor ingrese una descripción válida y un valor mayor a 0");
  }
};

// ========== AJUSTAR ALTURA DE TABS ==========

const ajustarAlturaTabs = () => {
  const formulario = document.querySelector(".formulario");
  const contenedorTabs = document.querySelector(".contenedor-tabs");

  if (formulario && contenedorTabs) {
    const alturaFormulario = formulario.offsetHeight;
    contenedorTabs.style.height = `${alturaFormulario}px`;
  }
};

// ========== EVENT LISTENERS ==========

document.addEventListener("DOMContentLoaded", () => {
  cargarApp();

  // Ajustar altura de tabs al cargar
  setTimeout(ajustarAlturaTabs, 100);

  // Manejar el envío del formulario
  document.getElementById("forma").addEventListener("submit", (evento) => {
    evento.preventDefault();
    agregarDato();
  });

  // Manejar los tabs
  const tabBtns = document.querySelectorAll(".tab-btn");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remover clase active de todos los botones y paneles
      document
        .querySelectorAll(".tab-btn")
        .forEach((b) => b.classList.remove("active"));
      document
        .querySelectorAll(".tab-panel")
        .forEach((p) => p.classList.remove("active"));

      // Agregar clase active al botón clickeado
      btn.classList.add("active");

      // Mostrar el panel correspondiente
      const tabName = btn.getAttribute("data-tab");
      document.getElementById(`tab-${tabName}`).classList.add("active");
    });
  });

  // Ajustar altura cuando cambia el tamaño de la ventana
  window.addEventListener("resize", ajustarAlturaTabs);
});
