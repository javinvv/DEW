const productos = [
    {id: 1, nombre: 'Raton', precio: '3', stock: '1'},
    {id: 2, nombre: 'teclado', precio: '5', stock: '2'}
];

function crearElemento(producto) {
  const plantilla = document.querySelector('#cajas');
  const copia = plantilla.content.cloneNode(true);
  const li = copia.querySelector('li');
  li.dataset.id = producto.id;
  li.querySelector('.nombre').textContent = producto.nombre;
  li.querySelector('.precio').textContent = `${producto.precio} €`;
  li.querySelector('.stock').textContent = producto.stock;
  li.classList.toggle('agotado', producto.stock === 0);
  return li;
}
for(const producto in productos){
    const li = crearElemento(producto);
    document.querySelector('ul').appendChild(li);
}