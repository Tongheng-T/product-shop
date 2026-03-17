<?php
// if(isset($_FILES['image'])){
//     $ext = pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION);
//     $target = __DIR__ . "/../images/" . time().rand(100,999).".".$ext;
//     move_uploaded_file($_FILES['image']['tmp_name'], $target);
//     echo json_encode(['path'=>substr($target, strpos($target,'images/'))]);
// }



if(isset($_FILES['image'])){

$folder = "../images/";
$name = time()."_".$_FILES['image']['name'];

move_uploaded_file($_FILES['image']['tmp_name'],$folder.$name);

echo json_encode([
"path"=>"images/".$name
]);

}