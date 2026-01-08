<?php

// Llama al archivo "funciones.php"
require 'includes/funciones.php';
// Manda a llamar la funcion que se definió en aquel archivo para que se ejecute aqui y se almacene en la
// variable menu
$menu = obtenerMenu();
// var_dump($menu);

// Convertir el arreglo a String para leerlo con JavaScript
echo json_encode($menu);