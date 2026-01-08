<?php
// CONECTAR A UNA BASE DE DATOS CON UNA FUNCION VIDEO 257
// Funcion para conectar a una base de datos
$db = mysqli_connect('localhost', 'root', '1099', 'burgerzone');

// Comprobar si se conectó correctamente
if(!$db){ // Si db está vacio...
    echo "Error en la conexion";
    exit; //... se detiene la ejecucion
}

// echo "Conectado";