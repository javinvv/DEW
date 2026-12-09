// Código de interfaz proporcionado.
function mostrarTabla() {
    const cuerpo = document.querySelector("#listado");
    cuerpo.replaceChildren();
    libros.forEach(function (elemento) {
        const fila = cuerpo.insertRow();
        fila.insertCell().append(elemento.codigo);
        fila.insertCell().append(elemento.titulo);
        fila.insertCell().append(elemento.precio);
        fila.insertCell().append(elemento.ejemplares);
    });
}
document.querySelector("#actualizar").addEventListener("click", mostrarTabla);
mostrarTabla();
