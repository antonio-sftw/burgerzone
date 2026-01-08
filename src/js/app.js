// SCRIPTS

// Variable global disponible en todas las funciones
let pagina = 1;

// Objeto "pedido", para validacion del formulario
const pedido = {
    nombre: '',
    apellido: '',
    telefono: '',          //mismos id de html
    direccion: '',
    observaciones: '',     
    comidas: [] //arreglo
}

// "Hasta que el documento se cargue, ejecutan las siguientes funciones..."
document.addEventListener('DOMContentLoaded', function(){
    // Funcionan en conjunto
    mostrarSeccion();
    cambiarSeccion();
    paginaDesplazamiento(); // Paginacion
    paginaSiguiente();      // Paginacion
    paginaAnterior();       // Paginacion
    
    mostrarMenu();

    mostrarResumen();
    nombrePedido();
    apellidoPedido();
    telefonoPedido();
    direccionPedido()
    observacionesPedido();
});

// SECCIONES

// Funcion que resalta el DIV HTML (menu, info cliente, resumen) segun la opcion que se presiona
function mostrarSeccion(){ //video 189 y 191
    // PARA EL DIV

    // Elimina clase 'mostrar-seccion' de la seccion anterior en caso que exista
    const seccionAnterior = document.querySelector('.mostrar-seccion');
    if(seccionAnterior){ // si existe...
        seccionAnterior.classList.remove('mostrar-seccion');
    }

    // A la variable "seccionActual" se le asigna el id del DIV de Opciones en HTML actual
    // seguido del valor actual de la variable global "pagina" (paso 1 por defecto) 
    const seccionActual = document.querySelector('#paso-' + pagina);
    // Le agrega la clase
    seccionActual.classList.add('mostrar-seccion');

    // PARA EL BOTON

    // Elimina clase 'actual' del button anterior en caso que exista
    const buttonAnterior = document.querySelector('.app__opciones .actual')
    if(buttonAnterior){ // si existe...
        buttonAnterior.classList.remove('actual');
    }

    // Resaltar Boton Actual en color
    const buttonActual = document.querySelector(`[data-paso="${pagina}"]`); //el data-paso de cada button en HTML
    // Le agrega la clase
    buttonActual.classList.add('actual');
}

// Funcion que oculta o muestra una seccion segun la opcion que se presiona
function cambiarSeccion(){ //video 189
    // Seleccionar todos los botones de la NAV y almacenarlos en la variable "opciones"
    const opciones = document.querySelectorAll('.app__opciones button')
    // Con un forEach, recorrer la variable iterandola para sacar cada opcion individual
    opciones.forEach(function(opcionIndividual){
        // A cada opcion individual se le agrega un evento de click
        opcionIndividual.addEventListener('click', function(evento){
            // console.log(evento.target);

            evento.preventDefault(); 

            // "evento.target.dataset.paso" da el id de data-paso que tiene cada button en string
            // Se convierte de string a numero
            // Se le asigna a la variable global "pagina"
            pagina = parseInt(evento.target.dataset.paso); //paso es el data-paso de cada button en HTML
            // console.log(pagina);

            // Se llama a esta funcion de arriba para detectar cambios aqui y cambiar a la seccion deseada
            mostrarSeccion();
            // Se llama a esta funcion de abajo para detectar cambios aqui y mostrar los botones de 
            // desplazamiento correspondientes a la pagina en la que se está
            paginaDesplazamiento();
        });
    });    
}

// PAGINACION

// Funcion para generar el desplazamiento entre anterior y siguiente
function paginaDesplazamiento(){
    // Crea las variables que hacen referencia a los id de los botones de HTML
    // Son las mismas que de las 2 funciones anteriores pero se deber crear otra vez para funcionar aqui
    const paginaSiguiente = document.querySelector('#siguiente');
    const paginaAnterior = document.querySelector('#anterior');

    // Si es la pagina 1 ...
    if(pagina === 1){
        // ...agrega la clase ocultar al boton "anterior"
        paginaAnterior.classList.add('ocultar');
        // ...quita la clase ocultar al boton "siguiente"
        paginaSiguiente.classList.remove('ocultar');
    // Si es la pagina 3 ...
    }else if(pagina === 3) {
        // ...agrega la clase al boton "siguiente"
        paginaSiguiente.classList.add('ocultar');
        // ...quita la clase al boton "anterior"
        paginaAnterior.classList.remove('ocultar');

        // ...llama a la funcion mostrarResumen de abajo para buscar por cambios
        mostrarResumen();
    
    }else{ // Si es la pagina 2 ...
        // ...quita la clase ocultar a los botones
        paginaAnterior.classList.remove('ocultar');
        paginaSiguiente.classList.remove('ocultar');
    }

    // Se vuelve a llamar a esta funcion de arriba para detectar cambios aqui y cambiar a la seccion deseada
    // Para que se pueda cambiar de seccion tanto con los botones de arriba como con estos
    mostrarSeccion();
}

// Funcion para el boton pagina siguiente
function paginaSiguiente(){
    // Crea la variable que hace referencia al id del boton "siguiente" de HTML
    const paginaSiguiente = document.querySelector('#siguiente');
    // Se le añade el evento de click
    paginaSiguiente.addEventListener('click', function(){
        // Se incrementa la variable global "pagina" en 1
        pagina++;
        // console.log(pagina);

        // LLama a la funcion para revisar si la variable global "pagina" cambio de valor
        paginaDesplazamiento();
    });
}

// Funcion para el boton pagina anterior
function paginaAnterior(){
    // Crea la variable que hace referencia al id del boton "anterior" de HTML
    const paginaAnterior = document.querySelector('#anterior');
    // Se le añade el evento de click
    paginaAnterior.addEventListener('click', function(){
        // Se decrementa la variable global "pagina" en 1
        pagina--;
        // console.log(pagina);

        // LLama a la funcion para revisar si la variable global "pagina" cambio de valor
        paginaDesplazamiento();
    });
}

// LISTA DE MENU

// Funcion que va a mostrar las comidas:
// Async - Await
// async no se sigue el codigo hasta que await se cumpla
async function mostrarMenu(){
    // LLeva Try-Catch porque es una parte critica del funcionamiento y si falla, la pagina sigue
    try {
        // La ruta de la conexion PHP con la base de datos
        const url = 'http://localhost:3000/menu.php';

        // Busca la informacion por la url y lo almacena en la variable "resultado"
        // await Se cumple hasta que traiga el archivo
        const resultado = await fetch(url);
        // console.log(resultado);

        // Convierte la informacion y la almacena en la variable "datos" que es un arreglo de objetos
        // await Se cumple hasta que se convierta a json
        const datos = await resultado.json();
        // console.log(datos);

        // Generar nuevo codigo (parrafo, h3 y div) HTML con JS 

        // Con un forEach, recorrer la variable iterandola para sacar cada elemento del menu
        datos.forEach(function(comidaIndividual){
            // Extrae cada elemento de un comidaIndividual y los alamacena en variables separadas
            const {id, nombre, precio, descripcion} = comidaIndividual; // Destructuring

            // Crea un PARRAFO donde va a estar contenida la informacion de la variable "nombre"
            const nombreComida = document.createElement('P');
            nombreComida.classList.add('nombre-comida');
            nombreComida.textContent = nombre;
            // Crea un PARRAFO donde va a estar contenida la informacion de la variable "descripcion"
            const descripcionComida = document.createElement('P');
            descripcionComida.classList.add('descripcion-comida');
            descripcionComida.textContent = descripcion;
            // Crea un PARRAFO donde va a estar contenida la informacion de la variable "precio"
            const precioComida = document.createElement('P');
            precioComida.classList.add('precio-comida');
            precioComida.textContent = "$ "+precio;
            
            // Crea un DIV para contener y mostrar los elementos de cada comida individual
            const divComida = document.createElement('DIV');
            divComida.classList.add('div-comida');
            divComida.dataset.idComida = id; // Le agrega el id de una comidaIndividual al DIV
             // Agrega los parrafos del nombre y precio al DIV
            divComida.appendChild(nombreComida);
            divComida.appendChild(descripcionComida);
            divComida.appendChild(precioComida);
            
            // Se crea la variable "listadoComidas" que es igual a la clase del DIV en HTML donde se agregará todo
            const listadoComidas = document.querySelector('.listado-menu');
            listadoComidas.appendChild(divComida);

            // Evento de seleccionar una comida 

            // Al divComida se le agrega una propiedad de evento "on click" que es igual a la funcion...
            divComida.onclick = seleccionarComida;                     // seleccionarComida de abajo
        });
    } catch (error) {
        console.log(error);
    }
}

// Funcion para seleccionar una comida
function seleccionarComida(evento){ // video 188

    // Crea una variable
    let elemento;

    // Forzar que el elemento que le den click sea el DIV
    // Si le dan click a un parrafo...
    if(evento.target.tagName === 'P'){
        // ...que pase a su padre (DIV)
        elemento = evento.target.parentElement;
    // Si no...
    }else{
        // ...que se quede en el padre (DIV)
        elemento = evento.target;
    }
    
    // Para seleccionar y deseleccionar, se le agrega o quita la clase "seleccionado"
    // Si ya esta seleccionado...
    if(elemento.classList.contains('seleccionado')){
        // ...quitalo
        elemento.classList.remove('seleccionado');

        // Quitar la cantidad seleccionada previamente
        const precioComida = elemento.firstElementChild.nextElementSibling.nextElementSibling;
        const precioAnterior = precioComida.textContent;
        const precioOriginal = precioAnterior.split(' X');
        // console.log(precioOriginal);
        precioComida.textContent = precioOriginal[0];

        // ...crea una variable del id (elemento) del DIV-comida seleccionado (video 195)
        // este id se le asignó en la funcion de arriba
        const id = parseInt(elemento.dataset.idComida);

        // ...y llama a la funcion pasandole la variable como parametro
        eliminarComida(id);

    // Si no...
    }else{
        // ...ponselo
        elemento.classList.add('seleccionado');
        // Bucle para evitar errores
        do{
            // Preguntar la cantidad al cliente y almacenar la respuesta
            const reply = prompt("¿Cuant@s " + elemento.firstElementChild.textContent + " deseas ordenar?", "");

            // Si la respuesta es 1 o mas de 1...
            if(reply >= 1){
                // ...crea un objeto de la informacion (elementos) del DIV-comida seleccionado (video 195)
                const comidaObj = {
                    id: parseInt(elemento.dataset.idComida), // id de la comida
                    nombre: elemento.firstElementChild.textContent, //nombre de la comida
                    precio: elemento.firstElementChild.nextElementSibling.nextElementSibling.textContent, //precio de la comida
                    cantidad: parseInt(reply)
                }
                // console.log(comidaObj);

                // Para que aparezca la cantidad que se eligio en el menu
                // precioComida es el parrafo donde va el precio en el listado del menu
                const precioComida = elemento.firstElementChild.nextElementSibling.nextElementSibling;
                precioComida.innerHTML = precioComida.textContent + '<span class="cant"> X ' + reply + '</span>';

                // ...y llama a la funcion pasandole el objeto como parametro
                agregarComida(comidaObj);

                ans = false;

            // Si se oprime cancelar
            }else if(reply === null){
                ans = false;
                elemento.classList.remove('seleccionado');

            // Si no...
            }else{
                // Pregintar si desea intentar otra vez
                const resp = confirm("La cantidad mínima es 1. ¿Te gustaria intentar otra vez?");
                if(resp){
                    ans = true;
                }else{
                    ans = false;
                    elemento.classList.remove('seleccionado');
                }
            }
        }while(ans === true);
    }
}

// Funcion que elimina una comida agregado del arreglo comidas[] en el objeto "pedido" (video 195)
function eliminarComida(id){ // la variable creada en seleccionarComida
    // Extrae la informacion del arreglo comidas[] del objeto pedido y la almacena en un nuevo arreglo
    const {comidas} = pedido; //DESTRUCTURING del objeto pedido

    // Filter Array Method es un arrow function que va a recorrer el arreglo comidas iterandolo para sacar
    // todas las comidas cuyo id sea diferente al que se esta eliminando
    pedido.comidas = comidas.filter(comida => comida.id !== id);
    // pedido.comidas = comidas.filter(function(comida) {
    //     return comida.id !== id;
    // });

    // console.log(pedido);
}

// Funcion que agrega una comida al arreglo comidas[] en el objeto "pedido" (video 195)
function agregarComida(comidaObj){ // el objeto creado en seleccionarComida
    // Extrae la informacion del arreglo comidas[] del objeto pedido y la almacena en un nuevo arreglo
    const {comidas} = pedido; //DESTRUCTURING del objeto pedido
    
    // Rest Operator o Spread Operator para para agregar la nueva comida al arreglo comidas[] del objeto pedido
    pedido.comidas = [...comidas, comidaObj];
    // console.log(pedido);
}



// FORMULARIO

// Funcion para validar el formulario y mostrar resumen
function mostrarResumen(){
    // Extrae la informacion de "pedido" y la almacena en variables individuales
    const {nombre, apellido, telefono, direccion, observaciones, comidas} = pedido; //DESTRUCTURING del objeto pedido

    // VALIDAR EL FORMULARIO

    // Se crea la variable "resumen" que es igual a la clase del DIV en HTML donde se va a agregar el resumen
    const resumen = document.querySelector('.resumen');

    // Limpiar el HTML de la primera vez que cargó la pagina y el objeto pedido estaba vacio
    // Mientras el DIV tenga codigo HTML dentro...
    while(resumen.firstChild){
        resumen.removeChild(resumen.firstChild);
    }

    // Si alguno de los elementos del objeto esta vacio...
    if(nombre === '' || apellido === '' || telefono === '' || direccion === '' || pedido.comidas.length === 0){
        // Se crea un parrafo de alerta
        const noLleno = document.createElement('P');
        noLleno.textContent = "No se ha seleccionado algo del menú o no se han llenado correctamente los datos del cliente."
        noLleno.classList.add('invalidar-resumen', 'centrar');
        // Se añade al HTML
        resumen.appendChild(noLleno);
        return; // corta la ejecucion del codigo de abajo
    }

    // Si todo esta correctamente llenado...
    const heading = document.createElement('H2');
    heading.textContent = "Resumen";
    // Mostrar resumen
    const headingDatos = document.createElement('H3');
    headingDatos.textContent = "Datos del cliente y observaciones";
    const nombrePedido = document.createElement('P');
    // "nombre" es la variable creada por el destructuring al inicio de la funcion
    nombrePedido.innerHTML = "<span>Nombre: </span>" + nombre; 
    nombrePedido.classList.add('resumen__parrafo');

    const apellidoPedido = document.createElement('P');
    // "apellido" es la variable creada por el destructuring al inicio de la funcion
    apellidoPedido.innerHTML = "<span>Apellido: </span>" + apellido; 
    apellidoPedido.classList.add('resumen__parrafo');

    const telefonoPedido = document.createElement('P');
    // "telefono" es la variable creada por el destructuring al inicio de la funcion
    telefonoPedido.innerHTML = "<span>Whatsapp: </span>" + telefono; 
    telefonoPedido.classList.add('resumen__parrafo');

    const direccionPedido = document.createElement('P');
    // "telefono" es la variable creada por el destructuring al inicio de la funcion
    direccionPedido.innerHTML = "<span>Dirección: </span>" + direccion; 
    direccionPedido.classList.add('resumen__parrafo');

    const observacionesPedido = document.createElement('P');
    // "email" es la variable creada por el destructuring al inicio de la funcion
    observacionesPedido.innerHTML = "<span>Observaciones: </span><br>" + observaciones; 
    observacionesPedido.classList.add('resumen__parrafo');

    // Comidas
    const comidasPedido = document.createElement('DIV');
    comidasPedido.classList.add('resumen-comidas');
    const headingcomidas = document.createElement('H3');
    headingcomidas.textContent = "Pedido";
    comidasPedido.appendChild(headingcomidas);

    let dinero = 0; // variable para sumar el total de las comidas, se usara adentro del forEach
    
    // "comidas" es la variable creada por el destructuring al inicio de la funcion
    // Con un forEach, recorrer la variable iterandola para sacar cada comida individual
    comidas.forEach(function(comidaInd){
        const {nombre, precio, cantidad} = comidaInd; // Destructuring

        // Cada comida va a ir en un DIV
        const contenedorComida = document.createElement('DIV');
        contenedorComida.classList.add('contenedor-comida');

        // La comida individual
        const nombreComida = document.createElement('P');
        nombreComida.textContent = nombre;
        nombreComida.classList.add('resumen__parrafo');

        const totalComida = precio.split('$') // separa el signo de precio del numero
        // El signo de precio es la posicion 1 del arreglo generado por split
        // Se convierte a tipo numerico y se suma para almacenarse en "dinero"
        // asi con cada iteracion del foreach se van sumando los precios por las cantidades de las comidas agregados
        dinero += (cantidad * parseInt(totalComida[1].trim()));

        const multip = (cantidad * parseInt(totalComida[1].trim()))

        const precioComida = document.createElement('P');
        precioComida.innerHTML = precio + '<span class="blanco"> X </span>' + cantidad + '<span class="blanco"> = </span>' + '$' + multip +'.00';
        precioComida.classList.add('precio-comida');

        // Se agregan los parrafos al div
        contenedorComida.appendChild(nombreComida);
        contenedorComida.appendChild(precioComida);
        // se agrega el div a la variable comidasPedido fuera del forEach
        comidasPedido.appendChild(contenedorComida);
    });

    // Se crea el parrafo para poner el total de dinero que se sumó
    const cantidadPagar = document.createElement('P');
    cantidadPagar.innerHTML = "<span>Total: </span>" + "$" + dinero;
    cantidadPagar.classList.add('cantidad-pagar');

    // Agregar resumen al HTML
    resumen.appendChild(heading);
    resumen.appendChild(headingDatos);
    resumen.appendChild(nombrePedido);
    resumen.appendChild(apellidoPedido);
    resumen.appendChild(telefonoPedido);
    resumen.appendChild(direccionPedido);
    resumen.appendChild(observacionesPedido);
    resumen.appendChild(comidasPedido);
    resumen.appendChild(cantidadPagar);
}

// Funcion que almacena el nombre introducido en el objeto "pedido"
function nombrePedido(){
    // Se crea la variable "nombre" que es igual al input del formulario
    const nombreInput = document.querySelector('#nombre'); //usando su id de HTML

    // VALIDACION EN TIEMPO REAL POR BOX
    const uno = document.querySelector('.uno');
    const errnombre = document.createElement('P');

    nombreInput.addEventListener('input', funcionLeerTexto); // se le agrega el evento de input

    function funcionLeerTexto(evento){
        // console.log(evento.target.value);

        // trim es una funcion que elimina espacios en blanco y caracteres al inicio o final de un string
        const nombreTexto = evento.target.value.trim(); //lo que se escriba se va guardando en la variable
        // console.log(nombreTexto);

        errnombre.classList.add('individual');

        // Validacion del nombre
        if(nombreTexto.length < 4){
            errnombre.textContent = "Campo incompleto, faltan " + (4 - nombreTexto.length) + " caracteres";
            uno.appendChild(errnombre);
            nombreInput.classList.remove('verde');
            nombreInput.classList.add('rojo');
            // el contenido de la variable se borra del objeto pedido, en la propiedad nombre
            pedido.nombre = '';
        }
        if(nombreTexto === ''){
            errnombre.remove();
            nombreInput.classList.remove('rojo');
            nombreInput.classList.remove('verde');
            // el contenido de la variable se borra del objeto pedido, en la propiedad nombre
            pedido.nombre = '';
        }
        if(nombreTexto.length >= 4){
            errnombre.remove();
            nombreInput.classList.remove('rojo');
            nombreInput.classList.add('verde');
            // el contenido de la variable se guarda en el objeto pedido, en la propiedad nombre
            pedido.nombre = nombreTexto;
        }
        // console.log(pedido);
    }
}

// Funcion que almacena el apellido introducido en el objeto "pedido"
function apellidoPedido(){
    // Se crea la variable "apellido" que es igual al input del formulario
    const apellidoInput = document.querySelector('#apellido'); //usando su id de HTML

    // VALIDACION EN TIEMPO REAL POR BOX
    const dos = document.querySelector('.dos');
    const errapellido = document.createElement('P');

    apellidoInput.addEventListener('input', funcionLeerTexto); // se le agrega el evento de input

    function funcionLeerTexto(evento){
        // console.log(evento.target.value);

        // trim es una funcion que elimina espacios en blanco y caracteres al inicio o final de un string
        const apellidoTexto = evento.target.value.trim(); //lo que se escriba se va guardando en la variable
        // console.log(apellidoTexto);

        errapellido.classList.add('individual');

        if(apellidoTexto.length < 4){
            errapellido.textContent = "Campo incompleto, faltan " + (4 - apellidoTexto.length) + " caracteres";
            dos.appendChild(errapellido);
            apellidoInput.classList.remove('verde');
            apellidoInput.classList.add('rojo');
            // el contenido de la variable se borra del objeto pedido, en la propiedad apellido
            pedido.apellido = '';
        }
        if(apellidoTexto === ''){
            errapellido.remove();
            apellidoInput.classList.remove('rojo');
            apellidoInput.classList.remove('verde');
            // el contenido de la variable se borra del objeto pedido, en la propiedad apellido
            pedido.apellido = '';
        }
        if(apellidoTexto.length >= 4){
            errapellido.remove();
            apellidoInput.classList.remove('rojo');
            apellidoInput.classList.add('verde');
            // el contenido de la variable se guarda en el objeto pedido, en la propiedad apellido
            pedido.apellido = apellidoTexto;
        }
        // console.log(pedido);
    };
}

// Funcion que almacena el telefono introducido en el objeto "pedido"
function telefonoPedido(){
    // Se crea la variable "telefono" que es igual al input del formulario
    const telefonoInput = document.querySelector('#telefono'); //usando su id de HTML

    // VALIDACION EN TIEMPO REAL POR BOX
    const tres = document.querySelector('.tres');
    const errtelefono = document.createElement('P');

    // Expresion regular para telefonos 10 digitos
    phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im;

    telefonoInput.addEventListener('input', funcionLeerTexto); // se le agrega el evento de input

    function funcionLeerTexto(evento){
        // console.log(evento.target.value);

        const telefonoTexto = evento.target.value; //lo que se escriba se va guardando en la variable
        // console.log(telefonoTexto);

        errtelefono.classList.add('individual');

        if(phoneRegex.test(telefonoTexto)){
            errtelefono.remove();
            telefonoInput.classList.remove('rojo');
            telefonoInput.classList.add('verde');
            // el contenido de la variable se guarda en el objeto pedido, en la propiedad telefono
            pedido.telefono = telefonoTexto;
        }
        if(!phoneRegex.test(telefonoTexto)){
            errtelefono.textContent = "Ingresa un número de celular válido";
            tres.appendChild(errtelefono);
            telefonoInput.classList.remove('verde');
            telefonoInput.classList.add('rojo');
            // el contenido de la variable se borra del objeto pedido, en la propiedad telefono
            pedido.telefono = '';
        }
        if(telefonoTexto === ''){
            errtelefono.remove();
            telefonoInput.classList.remove('rojo');
            telefonoInput.classList.remove('verde');
            // el contenido de la variable se borra del objeto pedido, en la propiedad telefono
            pedido.telefono = '';
        }
        // console.log(pedido);
    };
}

// Funcion que almacena la direccion introducida en el objeto "pedido"
function direccionPedido(){
    // Se crea la variable "direccion" que es igual al input del formulario
    const direccionInput = document.querySelector('#direccion'); //usando su id de HTML

    // VALIDACION EN TIEMPO REAL POR BOX
    const cuatro = document.querySelector('.cuatro');
    const errdireccion = document.createElement('P');

    direccionInput.addEventListener('input', funcionLeerTexto); // se le agrega el evento de input

    function funcionLeerTexto(evento){
        // console.log(evento.target.value);

        // trim es una funcion que elimina espacios en blanco y caracteres al inicio o final de un string
        const direccionTexto = evento.target.value.trim(); //lo que se escriba se va guardando en la variable
        // console.log(direccionTexto);

        errdireccion.classList.add('individual');

        if(direccionTexto.length < 10){
            errdireccion.textContent = "Campo incompleto, faltan " + (10 - direccionTexto.length) + " caracteres";
            cuatro.appendChild(errdireccion);
            direccionInput.classList.remove('verde');
            direccionInput.classList.add('rojo');
            // el contenido de la variable se borra del objeto pedido, en la propiedad direccion
            pedido.direccion = '';
        }
        if(direccionTexto === ''){
            errdireccion.remove();
            direccionInput.classList.remove('rojo');
            direccionInput.classList.remove('verde');
            // el contenido de la variable se borra del objeto pedido, en la propiedad direccion
            pedido.direccion = '';
        }
        if(direccionTexto.length >= 10){
            errdireccion.remove();
            direccionInput.classList.remove('rojo');
            direccionInput.classList.add('verde');
            // el contenido de la variable se guarda en el objeto pedido, en la propiedad direccion
            pedido.direccion = direccionTexto;
        }
        // console.log(pedido);
    };
}

// Funcion que almacena las observaciones introducidas en el objeto "pedido"
function observacionesPedido(){
    // Se crea la variable "observaciones" que es igual al input del formulario
    const observacionesInput = document.querySelector('#observaciones'); //usando su id de HTML

    // por defecto
    pedido.observaciones = 'Sin observaciones';

    observacionesInput.addEventListener('input', funcionLeerTexto); // se le agrega el evento de input

    function funcionLeerTexto(evento){
        // console.log(evento.target.value);

        // trim es una funcion que elimina espacios en blanco y caracteres al inicio o final de un string
        const observacionesTexto = evento.target.value.trim(); //lo que se escriba se va guardando en la variable
        // console.log(observacionesTexto);

        if(observacionesTexto !== ''){
            observacionesInput.classList.add('verde');
            // el contenido de la variable se guarda en el objeto pedido, en la propiedad observaciones
            pedido.observaciones = observacionesTexto;
        }else{
            observacionesInput.classList.remove('verde');
            pedido.observaciones = 'Sin observaciones';
        }
    };
    // console.log(pedido);
}