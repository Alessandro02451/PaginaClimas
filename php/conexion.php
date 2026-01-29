<?php
function conn(){

$dbase = "comprasmaxair";
$usuario = "root";
$password = "";
$host = "localhost";

$conexion = mysqli_connect($host, $usuario, $password, $dbase);

if(!$conexion){
    error_log("Error DB " . mysqli_connect_error());
    die("Error interno del servidor");
}

return $conexion;
}
?>