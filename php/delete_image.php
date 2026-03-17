<?php

$data = json_decode(file_get_contents("php://input"), true);

$path = "../" . $data["path"];

if(file_exists($path)){
    unlink($path);
}

echo json_encode(["success"=>true]);

?>