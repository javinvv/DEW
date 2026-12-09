// Código de interfaz proporcionado.
function mostrarTabla() {
    const cuerpo = document.querySelector("#listado");
    cuerpo.replaceChildren();
    productos.forEach(function (elemento) {
        const fila = cuerpo.insertRow();
        fila.insertCell().append(elemento.codigo);
        fila.insertCell().append(elemento.nombre);
        fila.insertCell().append(elemento.precio);
        fila.insertCell().append(elemento.stock);
    });
}
document.querySelector("#actualizar").addEventListener("click", mostrarTabla);
mostrarTabla();
