const boton = document.getElementById("boton");
const nombre = document.getElementById("nombre");

boton.addEventListener("click",(event)=>{
event.preventDefault();
    const numero_tarjeta = document.getElementById("numero_tarjeta").value;

    const datosAEnviar = {
        numero_tarjeta: numero_tarjeta, 
        accion: 'titular'              
    };
    
    fetch ('servidor.php',{
        //Aqui va lo enviado,en el body
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },
        // INDISPENSABLE: Convertir el Array de JS a una cadena JSON para el body
        body: JSON.stringify(datosAEnviar)

    }) 
    //Hace la peticion al php
    .then(respuesta =>{
        return respuesta.text(); //Obtiene la primera respuesta y la codifica a texto para el JS
    })
        .then(datos => { //Automaticamente mete lo que obtiene de respuesta a "datos" donde lo manejo 
            nombre.value = datos;
        })
});


const ultimos_movimientos = document.getElementById("movimientos");
const div = document.querySelector("div");

ultimos_movimientos.addEventListener("click",(event)=>{
event.preventDefault();
    const numero_tarjeta = document.getElementById("numero_tarjeta").value;

    const datosAEnviar = {
        numero_tarjeta: numero_tarjeta, 
        accion: 'movimientos'              
    };

    fetch ('servidor.php',{
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },
        // INDISPENSABLE: Convertir el Array de JS a una cadena JSON para el body
        body: JSON.stringify(datosAEnviar)

    }) 
    //Hace la peticion al php
    .then(respuesta =>{
        return respuesta.json(); //Obtiene la primera respuesta y la codifica a json para el JS
    })
        .then(datos => { //Automaticamente mete lo que obtiene de respuesta a "datos" donde lo manejo
            div.innerHTML = ""; 
            datos.forEach(element => {
                div.innerHTML += element+"<br>";
            });
        })
});
