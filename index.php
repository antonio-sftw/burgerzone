<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Burger Zone | Tula Hidalgo</title>
    <meta name="description" content="¡Prueba nuestro menú digital! Escoge, pide y disfruta!">
    <meta name="keywords" content="hamburguesas, hot-dogs, papas, sodas"> 
    <meta name="author" content="Antonio Tapia">
    <link rel="icon" href="build/imagenes/favicon.jpeg" type="image/jpg"> <!-- miniatura en la pestaña -->
    <!-- ETIQUETAS PARA REDES SOCIALES -->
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
    <!-- PRELOAD -->
    <link rel="preload" href="build/css/app.css" as="style">
    <link rel="stylesheet" href="build/css/app.css">
</head>

<body>
    <div class="burger"> <!-- BLOQUE CONTENIDO-BURGER -->
        <div class="burger__imagen"></div> <!-- Se agrega con CSS -->
        
        <div class="burger__app contenedor"> <!-- 2 clases -->
            <header class="app__header">
                <h1>Burger Zone&reg;</h1>
            </header>

            <nav class="app__opciones">
                <!-- El data-paso es para mostrar las secciones y que la paginacion funcione con JS -->
                <button type="button" data-paso="1">Menú</button>
                <button type="button" data-paso="2">Info Cliente</button>
                <button type="button" data-paso="3">Resumen</button>
            </nav>

            <!-- Opciones -->
            <!-- El id paso- es para mostrar las secciones y que la paginacion funcione con JS -->
            <div id="paso-1" class="opciones"> <!-- MENU -->
                <h2>Menú</h2>
                <p class="centrar">Arma tu pedido:</p>
                <p class="aviso">Hamburguesas y Hot-Dogs llevan: cebolla, jitomate, chiles, catsup, crema y mostaza.</p>
                <p class="centrar leyenda"">Para quitar algo de tu pedido, vuelve a presionarlo.</p>
                <!-- El menú se añade con codigo JavaScript (ver app.js en src) -->
                <div class="listado-menu"></div>
            </div> <!-- FIN MENU -->

            <div id="paso-2" class="opciones"> <!-- INFO CLIENTE -->
                <h2>Tus Datos y Observaciones</h2>
                <p class="centrar">Ingresa tus datos y observaciones sobre la preparación de tu pedido:</p>
                <p class="centrar leyenda">Todos los campos son obligatorios.</p>

                <form class="formulario">
                    <div class="campo-especifico"> <!-- BLOQUE CAMPO-ESPECIFICO -->
                        <label class="campo-especifico__label" for="nombre">Nombre:</label>
                        <input class="campo-especifico__input" type="text" placeholder="4 caracteres min." id="nombre" autofocus>
                    </div> <!-- FIN BLOQUE CAMPO-ESPECIFICO -->
                    
                    <div class="uno"></div> <!-- PARA MENSAJE DE ERROR EN JS -->

                    <div class="campo-especifico"> <!-- BLOQUE CAMPO-ESPECIFICO -->
                        <label class="campo-especifico__label" for="apellido">Apellido:</label>
                        <input class="campo-especifico__input" type="text" placeholder="4 caracteres min." id="apellido">
                    </div> <!-- FIN BLOQUE CAMPO-ESPECIFICO -->

                    <div class="dos"></div> <!-- PARA MENSAJE DE ERROR EN JS -->

                    <div class="campo-especifico"> <!-- BLOQUE CAMPO-ESPECIFICO -->
                        <label class="campo-especifico__label" for="telefono">Celular:</label>
                        <input class="campo-especifico__input" type="tel" placeholder="Celular (Whatsapp)" id="telefono">   
                    </div> <!-- FIN BLOQUE CAMPO-ESPECIFICO -->

                    <div class="tres"></div> <!-- PARA MENSAJE DE ERROR EN JS -->

                    <div class="campo-especifico"> <!-- BLOQUE CAMPO-ESPECIFICO -->
                        <label class="campo-especifico__label" for="direccion">Dirección:</label>
                        <input class="campo-especifico__input" type="text" placeholder="Ej: Allende #12, Col. Centro, Tula" id="direccion">
                    </div> <!-- FIN BLOQUE CAMPO-ESPECIFICO -->

                    <div class="cuatro"></div> <!-- PARA MENSAJE DE ERROR EN JS -->

                    <div class="campo-especifico textarea"> <!-- BLOQUE CAMPO-ESPECIFICO -->
                        <label class="campo-especifico__label" for="observaciones">Observaciones:</label>
                        <textarea class="campo-especifico__input campo-especifico__input--textarea" id="observaciones" placeholder="Sin cebolla, sin mostaza, poco jitomate, etc. (Opcional)"></textarea>
                    </div> <!-- FIN BLOQUE CAMPO-ESPECIFICO -->
                </form>
            </div> <!-- FIN INFO CLIENTE -->

            <div id="paso-3" class="opciones resumen"> <!-- RESUMEN --> <!-- 2 clases -->
                <h2>Resumen</h2>
                <!-- El resumen se añade con codigo JavaScript (ver app.js en src) -->
            </div><!-- FIN RESUMEN -->

            <div class="paginacion"> <!-- PAGINACION -->
                <button type="button" id="anterior">&laquo; Anterior</button> <!-- agrega flechas -->
                <button type="button" id="siguiente">Siguiente &raquo;</button>
            </div> <!-- FIN PAGINACION -->
            <!-- Fin Opciones -->

            <?php
                $fecha = date('Y'); // actualizar el año automaticamente
            ?>

            <p class="copyright">Visítanos en Col. Centro,  U.H. Pemex, Tula de Allende, Hgo.</p>
            <p class="copyright">Burger Zone &reg; | Todos los derechos reservados <?php echo $fecha ?> &copy;</p>
        </div>
    </div> <!-- FIN BLOQUE CONTENIDO-BURGER -->

    <script src="build/js/bundle.js"></script>
</body>
</html>