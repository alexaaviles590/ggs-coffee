// Verificar que el JS funciona
console.log("JS conectado correctamente ☕");

// BOTÓN PEDIDO
function hacerPedido() {
    alert("☕ Pedido realizado con éxito");
}

// PROMOCIÓN
function verPromo() {
    alert("🎉 2x1 en cafés todos los viernes");
}

// FIDELIZACIÓN
let puntos = 0;

function agregarPuntos() {
    puntos += 10;
    document.getElementById("puntos").innerText = puntos;
}

// CONTACTO
function enviarMensaje() {
    alert("📩 Mensaje enviado");
}

let carrito = [];
let total = 0;

function agregarAlCarrito(producto, precio) {
    carrito.push(producto);
    total += precio;

    let lista = document.getElementById("lista-carrito");
    let item = document.createElement("li");
    item.textContent = producto + " - $" + precio;
    lista.appendChild(item);

    document.getElementById("total").innerText = total;
}

function comprar() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío");
    } else {
        alert("Compra realizada por $" + total + " MXN ☕");
        carrito = [];
        total = 0;
        document.getElementById("lista-carrito").innerHTML = "";
        document.getElementById("total").innerText = 0;
    }
}