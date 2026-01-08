<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Burger Zone | Tula Hidalgo</title>
    <meta name="description" content="¡Prueba nuestro menú digital! Escoge, pide y disfruta!">
    <meta name="keywords" content="hamburguesas, hot-dogs, papas, sodas"> 
    <meta name="author" content="Antonio Tapia">
    <link rel="icon" href="build/imagenes/favicon.jpeg" type="image/jpg"> 
    <meta property="og:type" content="website">
    <meta property="og:title" content="Burger Zone | Tula Hidalgo">
    <meta property="og:description" content="¡Prueba nuestro menú digital! Escoge, pide y disfruta :D">
    <meta property="og:url" content="https://burgerzone.netlify.app">
    <meta property="og:site_name" content="Burger Zone">
    <meta property="og:image" content="https://i.postimg.cc/vBz80wkt/logo.jpg">
    <meta property="og:image:secure_url" content="https://i.postimg.cc/vBz80wkt/logo.jpg">
    <meta property="og:image:width" content="300">
    <meta property="og:image:height" content="300">
    <meta property="og:image:alt" content="logo">
    <meta property="og:image:type" content="image/jpg">
    <link rel="preload" href="build/css/app.css" as="style">
    <link rel="stylesheet" href="build/css/app.css">
</head>

<body>
    <div class="burger"> 
        <div class="burger__imagen"></div> 
        
        <div class="burger__app contenedor"> 
            <header class="app__header">
                <h1>Burger Zone&reg;</h1>
            </header>

            <nav class="app__opciones">
                <button type="button" data-paso="1">Menú</button>
                <button type="button" data-paso="2">Info Cliente</button>
                <button type="button" data-paso="3">Resumen</button>
            </nav>
            
            <div id="paso-1" class="opciones"> 
                <h2>Menú</h2>
                <p class="centrar">Arma tu pedido:</p>
                <p class="aviso">Hamburguesas y Hot-Dogs llevan: cebolla, jitomate, chiles, catsup, crema y mostaza.</p>
                <p class="centrar leyenda"">Para quitar algo de tu pedido, vuelve a presionarlo.</p>
                <div class="listado-menu"></div>
            </div> 

            <div id="paso-2" class="opciones"> 
                <h2>Tus Datos y Observaciones</h2>
                <p class="centrar">Ingresa tus datos y observaciones sobre la preparación de tu pedido:</p>
                <p class="centrar leyenda">Todos los campos son obligatorios.</p>

                <form class="formulario">
                    <div class="campo-especifico"> 
                        <label class="campo-especifico__label" for="nombre">Nombre:</label>
                        <input class="campo-especifico__input" type="text" placeholder="4 caracteres min." id="nombre" autofocus>
                    </div> 
                    
                    <div class="uno"></div> 

                    <div class="campo-especifico"> 
                        <label class="campo-especifico__label" for="apellido">Apellido:</label>
                        <input class="campo-especifico__input" type="text" placeholder="4 caracteres min." id="apellido">
                    </div> 

                    <div class="dos"></div> 

                    <div class="campo-especifico"> 
                        <label class="campo-especifico__label" for="telefono">Celular:</label>
                        <input class="campo-especifico__input" type="tel" placeholder="Celular (Whatsapp)" id="telefono">   
                    </div> 

                    <div class="tres"></div> 

                    <div class="campo-especifico"> 
                        <label class="campo-especifico__label" for="direccion">Dirección:</label>
                        <input class="campo-especifico__input" type="text" placeholder="Ej: Allende #12, Col. Centro, Tula" id="direccion">
                    </div> 

                    <div class="cuatro"></div> 

                    <div class="campo-especifico textarea"> 
                        <label class="campo-especifico__label" for="observaciones">Observaciones:</label>
                        <textarea class="campo-especifico__input campo-especifico__input--textarea" id="observaciones" placeholder="Sin cebolla, sin mostaza, poco jitomate, etc. (Opcional)"></textarea>
                    </div> 
                </form>
            </div> 

            <div id="paso-3" class="opciones resumen"> 
                <h2>Resumen</h2>
            </div>

            <div class="paginacion"> 
                <button type="button" id="anterior">&laquo; Anterior</button> 
                <button type="button" id="siguiente">Siguiente &raquo;</button>
            </div> 

            <?php
                $fecha = date('Y'); // actualizar el año automaticamente
            ?>

            <p class="copyright">Visítanos en Col. Centro,  U.H. Pemex, Tula de Allende, Hgo.</p>
            <p class="copyright">Burger Zone &reg; | Todos los derechos reservados <?php echo $fecha ?> &copy;</p>
        </div>
    </div> 

    <script src="build/js/bundle.js"></script>
</body>
</html>