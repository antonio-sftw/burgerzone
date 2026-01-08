<?php

// Funcion (retorna un arreglo) para obtener el menu de la BD
function obtenerMenu() : array { // la funcion retorna un arreglo
    try {
        // Importar la conexion
        require 'database.php';
        // var_dump($db);

        // Escribir el codigo de la consulta SQL
        $sql = "SELECT * FROM Menu";

        $consulta = mysqli_query($db, $sql); // sus parametros son el enlace a la BD y la consulta a realizar
        // echo "<pre>";
        // var_dump($consulta);
        // echo "</pre>";

        // Crear un arreglo normal para guardar los resultados de la consulta
        $menu = [];
        $i = 0; //contador

        // Obtener los resultados

        // Mientras haya registros en la tabla consultada...
        // transforma el resultado de la consulta en arreglos asociativos PHP
        while($row = mysqli_fetch_assoc($consulta)){
            // los arreglos asociativos se van guardando en el arreglo normal uno por cada iteracion
            $menu[$i]['id'] = $row['Id'];
            $menu[$i]['nombre'] = $row['Nombre'];
            $menu[$i]['precio'] = $row['Precio'];
            $menu[$i]['descripcion'] = $row['Descripcion'];

            $i++; //contador
        }
        // echo "<pre>";
        // var_dump($menu);
        // echo "</pre>";
        return $menu; // retorna el arreglo

    } catch (\Throwable $th) {
        //throw $th;
        var_dump($th); // para ver el error, en caso de que se presente
    }
}

// Se manda a llamar la funcion para su ejecucion
obtenerMenu();