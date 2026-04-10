let carrito = [];
let total = 0;

function agregar(nombre, precio) {
  carrito.push({ nombre, precio });
  total += precio;
  actualizarCarrito();
}

function quitar(index) {
  total -= carrito[index].precio;
  carrito.splice(index, 1);
  actualizarCarrito();
}

function actualizarCarrito() {
  const lista = document.getElementById("listaCarrito");
  lista.innerHTML = "";

  carrito.forEach((item, index) => {
    lista.innerHTML += `
      <li class="item-carrito">
        
        <div class="info-item">
          <span class="nombre">${item.nombre}</span>
          <span class="precio">$${item.precio}</span>
          <button class="btn-quitar" onclick="quitar(${index})">Quitar</button>
        </div>

        <div class="acciones">
        <button class="btn-menos" onclick="quitar(${index})">➖</button>
        <button class="btn-mas" onclick="agregar('${item.nombre}', ${item.precio})">➕</button>
        </div>

      </li>
    `;
  });

  document.getElementById("total").innerText = total;
}

function enviarPedido(e) {
  e.preventDefault();

  if (carrito.length === 0) {
    alert("Carrito vacío");
    return false;
  }

  let codigo = "PED-" + Math.floor(Math.random()*9999);
  let ref = "REF-" + Math.floor(Math.random()*999999);

  let resumen = carrito.map(p=>p.nombre).join(", ");

  let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

  pedidos.push({
    productos: resumen,
    total: total,
    codigo: codigo,
    referencia: ref,
    fecha: new Date().toLocaleString()
  });

  localStorage.setItem("pedidos", JSON.stringify(pedidos));

  document.getElementById("pedidoInput").value = resumen;
  document.getElementById("totalInput").value = total;
  document.getElementById("codigoInput").value = codigo;
  document.getElementById("refInput").value = ref;

  alert("Pedido enviado 🚀");

  carrito = [];
  total = 0;
  actualizarCarrito();

  e.target.submit();
}

// ADMIN

function verificarPIN() {
  let pin = document.getElementById("pin").value;

  if (pin === "PUSH") {
    document.getElementById("loginAdmin").style.display = "none";
    document.getElementById("panelAdmin").style.display = "block";
    cargarPedidos();
  } else {
    alert("Contraseña incorrecta");
  }
}

function cargarPedidos() {
  let cont = document.getElementById("pedidos");
  cont.innerHTML = "";

  let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [];

  pedidos.forEach(p => {
    cont.innerHTML += `
      <div class="pedido-card">
        <b>${p.productos}</b><br>
        Total: $${p.total}<br>
        Código: ${p.codigo}<br>
        Ref: ${p.referencia}<br>
        <small>${p.fecha}</small>
      </div>
    `;
  });
}

let lastScroll = 0;

window.addEventListener("scroll", () => {
  const btn = document.querySelector(".btn-admin");
  const currentScroll = window.pageYOffset;

  if (!btn) return;

  if (currentScroll > lastScroll) {
    // 🔽 bajando → se oculta
    btn.classList.add("hide");
  } else {
    // 🔼 subiendo → aparece arriba
    btn.classList.remove("hide");
  }

  lastScroll = currentScroll;
});

