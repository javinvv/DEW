// Código de interfaz proporcionado.
function mostrarTabla() {
    const cuerpo = document.querySelector("#listado");
    cuerpo.replaceChildren();
    peliculas.forEach(function (elemento) {
        const fila = cuerpo.insertRow();
        fila.insertCell().append(elemento.codigo);
        fila.insertCell().append(elemento.titulo);
        fila.insertCell().append(elemento.tarifa);
        fila.insertCell().append(elemento.copias);
    });
}
document.querySelector("#actualizar").addEventListener("click", mostrarTabla);
mostrarTabla();
