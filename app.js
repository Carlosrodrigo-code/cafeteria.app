let pedido = [];
let total = 0;

function agregar(nombre, precio) {
  pedido.push(nombre + " $" + precio);
  total += precio;
  document.getElementById("total").innerText = total;
}

function prepararPedido() {
  if (pedido.length === 0) {
    alert("Agrega productos al carrito");
    return false;
  }

  let codigoPedido = "PED-" + Math.floor(Math.random() * 9000 + 1000);
  let referenciaPago = "REF-" + Math.floor(Math.random() * 900000 + 100000);

  document.getElementById("pedidoInput").value = pedido.join(", ");
  document.getElementById("totalInput").value = "$" + total;
  document.getElementById("codigoInput").value =
    codigoPedido + " | Referencia: " + referenciaPago;

  // Mostrar datos al cliente
  alert(
    "Pedido generado\n\n" +
    "Código: " + codigoPedido + "\n" +
    "Referencia de pago: " + referenciaPago + "\n\n" +
    "Realiza el pago con esta referencia"
  );

  pedido = [];
  total = 0;
}
