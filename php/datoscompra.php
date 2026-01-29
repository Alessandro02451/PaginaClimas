<?php

require_once "conexion.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);                        //Seguridad para url
    exit("Metodo no permitido");
}

$nombre = trim($_POST["nombre"] ?? "");
$apellidos = trim($_POST["apellidos"] ?? "");
$direccion = trim($_POST["direccion"] ?? "");
$email = trim($_POST["email"] ?? "");
$numero = trim($_POST["numero"] ?? "");
$cantidad = trim($_POST["cantidad"] ?? "");              //Validar datos
$modelo = trim($_POST["modelo"] ?? "");
$tonelaje = trim($_POST["tonelaje"] ?? "");
$voltaje = trim($_POST["voltaje"] ?? "");

if($nombre === "" || $apellidos === "" || $direccion ==="" || $email ==="" || $numero ===""){
http_response_code(400);
exit("Datos no validos");

}

$nombre = htmlspecialchars($nombre);
$apellidos = htmlspecialchars($apellidos);
$direccion = htmlspecialchars($direccion);
$email = htmlspecialchars($email);
$numero = htmlspecialchars($numero);                          //Evitar otros datos
$cantidad = htmlspecialchars($cantidad);
$modelo = htmlspecialchars($modelo);
$tonelaje = htmlspecialchars($tonelaje);
$voltaje = htmlspecialchars($voltaje);


$conexion = conn();                                             //Conexion



$sql = "INSERT INTO datos_compra(nombre, apellidos,
 direccion, email, numero, cantidad, modelo,
 tonelaje, voltaje) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";

$stmt = mysqli_prepare($conexion, $sql);

mysqli_stmt_bind_param(
    $stmt,
    "ssssiisss",
    $nombre,
    $apellidos,
    $direccion,                                                 //Prepared statement
    $email,
    $numero,
    $cantidad,
    $modelo,
    $tonelaje,
    $voltaje
);



if(!mysqli_stmt_execute($stmt)){
    error_log(mysqli_error($conexion));
    exit("No se pudo guardar");
}

exit("Datos guardados correctamente");
?>