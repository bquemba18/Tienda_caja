document.addEventListener("DOMContentLoaded", () => {
  
function cargarCategorias(){

fetch("http://localhost:3000/api/categorias") /*llamamos a la url a la que haremos la solictud */
    .then(res => res.json()) /*con then obtenemos la respuesta del backendy la convertimos en json osea como un end point */
    .then(data =>{   /* en data ya tenemos los datos  */
        const lista = document.getElementById("lista-categorias") /* con esto traemos la lista vacia y la ponemos en una variable  */
        lista.innerHTML=""; /*Lo  que hace es vaciar la lista , para que cuandop se agregue una categoria no se duplique si no aparesca solo la nueva categoria */
        data.forEach(categoria => {     /* conesto recorrermos los datos , osea la respuesta  */
            const li = document.createElement("li");  /* con esto creamos un li nuvo , oseaa un elemnto nuevo en la lista */
            li.textContent = categoria.nombre;  /* con esto le ponemos los datos del backend al li creado*/
            lista.appendChild(li);  /* con esto anadimos el li a la lista*/
        });
    })  

}
cargarCategorias();/*llamamos a la funcion para que se actualice la lista */

const form = document.getElementById("formulario-categorias");/* en una variable metemos el formulario*/

form.addEventListener("submit" , (e)=>{  /* escuvhamos el submit en el boton de guardar categoria*/
    e.preventDefault();   /*Esto evita que se nos recargue la pagiona , el formulario por defecto al fdar guardar se recarga*/
    const input = document.getElementById("name"); /*traemos el input en el que se ponen los datos */
    const nombre = input.value   /*  sacamos los datos del input y los metemos en una variable*/
    fetch("http://localhost:3000/api/categorias",{ /* ingresa a la direccion donde se van a alojar los datos*/ 
        method:"POST",   /* metodo que se va a utilizar*/
        headers: {   
            "Content-Type":"application/JSON" /* esto convierte los datos  en un json*/
        },
        body:JSON.stringify({nombre:nombre}) /*y esto los convierte en texto ,  */

    })
    .then(res => res.json()) /*esto convierte la respuesta los datos en json */
    .then(data =>{     /*se crea una funcion */
        console.log(data); /* esto muestra lo que respondio el backed  , osea como datos guardadso*/
        cargarCategorias() /*actuliza la lista de categorias para que aparezaca la nueva sin recargar */
    })
})    



function cargarSelectCategorias(){  /* creamos la funcion para que en el select de productos se carguen las categorias*/
    const select = document.getElementById("select-categoria"); /* traemos el select , que en este momento pues esta vacio*/

    fetch("http://localhost:3000/api/categorias")  /* entramos a la direccion donde se encuientran las categorias*/
    .then(res => res.json())   /* aqui le pedimos que convierta la respuesta en un json*/
    .then(data =>{    /* en data estan los datos que mando el backend */
        data.forEach(categoria =>{  /* recoremos el array , y ponemos un parametro categoria para poder selecionar algun campo*/
            const option = document.createElement("option"); /* creacmos el elemnto option */
            option.value= categoria.id;  /* le asgnamos a option el id es decir el valor */
            option.textContent = categoria.nombre; /*cambiamos el valor de option por el valor de la categoria*/ 
            select.appendChild(option); /* anadimos la opcion a la lista*/
        })
    })
}

cargarSelectCategorias();



function cargarProductos(){ 
    fetch("http://localhost:3000/api/productos")
    .then(res=> res.json())
    .then(data => {
        const listaProductos = document.getElementById("lista-productos");
        listaProductos.innerHTML="";
        data.forEach(productos =>{
            const li = document.createElement("li");
            li.textContent = productos.nombre + "- $" + productos.precio;
            listaProductos.appendChild(li)            
        })
    })
}
cargarProductos();

const formProductos = document.getElementById("formulario-productos");
formProductos.addEventListener("submit", (e)=>{
    e.preventDefault();
    const name_producto = document.getElementById("name_producto").value;
    const price_producto = document.getElementById("price_producto").value;
    const select_categoria = document.getElementById("select-categoria").value;
    const descripcion_producto = document.getElementById("descripcion-producto").value;

    fetch("http://localhost:3000/api/productos",
        {
               method:"POST",   /* metodo que se va a utilizar*/
        headers: {   
            "Content-Type":"application/JSON" /* esto convierte los datos  en un json*/
        },
        body:JSON.stringify({
            nombre:name_producto,
            precio:price_producto,
            categoria: select_categoria,
            descripcion: descripcion_producto
        }) /*y esto los convierte en texto ,  */
        }
    )
     
        .then(res => res.json())
        .then(data=>{
            console.log(data);
            cargarProductos();
        })
}) 
    
});