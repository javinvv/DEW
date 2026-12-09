// Código de interfaz proporcionado.
function mostrarTabla() {
    const cuerpo = document.querySelector("#listado");
    cuerpo.replaceChildren();
    vehiculos.forEach(function (elemento) {
        const fila = cuerpo.insertRow();
        fila.insertCell().append(elemento.codigo);
        fila.insertCell().append(elemento.matricula);
        fila.insertCell().append(elemento.tarifa);
        fila.insertCell().append(elemento.horas);
    });
}
document.querySelector("#actualizar").addEventListener("click", mostrarTabla);
mostrarTabla();
