<?php
header("Content-Type: application/json");
require_once '../config/connection.php';

if ($_POST) {
    $name = $_POST['name'];
    $address = $_POST['address'];
    $salary = $_POST['salary'];

    $sql = "INSERT INTO employees (name, address, salary) VALUES (?, ?, ?)";
    $stmt = $pdo->prepare($sql);
    
    if ($stmt->execute([$name, $address, $salary])) {
        echo json_encode(["status" => "success", "message" => "Empleado creado"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error al guardar"]);
    }
}
?>