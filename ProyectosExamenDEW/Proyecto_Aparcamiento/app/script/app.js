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
    //pregunta 7
    /*const v1 = vehiculos.find(x=> x.codigo === "V01");
    const importes = v1.tarifa * v1.horas
    console.log(importes)*/
}
//Ejercicio10
/*function ampliar(matricula){
    let encontrado = false;
    if(vehiculos.find(x=> x.codigo === matricula)){
        const v = vehiculos.find(x=> x.codigo === matricula);
        const sumaH = v.horas + 1;
        encontrado = true;
        console.log(sumaH + "" + encontrado)
    }
}*/
//Ejercicio11
/*function estanciaM(){
    const media = vehiculos.reduce((suma, x) => suma + x.horas, 0) / vehiculos.length;
    console.log(media);
}*/
//Ejercicio12
/*function cobrosPendientes(minimo, horas){
    if(horas === null){
        horas = 1;
    }
    array = [...vehiculos];
    v = vehiculos.filter(x=> x.tarifa > minimo)
    m = v.map(x=> ({matricula: x.matricula}))
    console.log(m);
}*/
document.querySelector("#actualizar").addEventListener("click", mostrarTabla);
mostrarTabla();
