<?php
$data = file_get_contents("php://input");
$file = __DIR__ . "/../products.json";
file_put_contents($file, $data);
echo "ok";