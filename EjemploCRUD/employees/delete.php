<?php
header("Content-Type: application/json");
require_once '../config/connection.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = $_POST['id'];

    $sql = "DELETE FROM employees WHERE id = ?";
    $stmt = $pdo->prepare($sql);
    
    if ($stmt->execute([$id])) {
        echo json_encode(["status" => "success", "message" => "Empleado eliminado"]);
    } else {
        echo json_encode(["status" => "error", "message" => "No se pudo eliminar"]);
    }
}
?>