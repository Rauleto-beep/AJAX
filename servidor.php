<?php
$clientes = [
    [
        "numero" => 1024,
        "titular" => "Luis Sanz Mesa",
        "ultimo_movimiento" => ["-150","-155","-160","-165"]
    ],
    [
        "numero" => 1025,
        "titular" => "Estrella Sanchez Lopes",
        "ultimo_movimiento" => ["-50","-60","-70","-80"]
    ],
    [
        "numero" => 1026,
        "titular" => "Diego Rodriguez Ayuso",
        "ultimo_movimiento" => ["-20","-25","-30","-35"]
    ]
];

$json_data = file_get_contents('php://input'); //Para recibir lo enviado en el cliente

$datos = json_decode($json_data,true);

$accion = $datos['accion'];
$num_tarjeta = $datos['numero_tarjeta'];

if ($accion == "titular"){
    foreach ($clientes as $c){
        if ($num_tarjeta == $c['numero']){
            echo $c['titular'];
        }
    }
}
else if ($accion == "movimientos"){
    foreach ($clientes as $c){
        if ($num_tarjeta == $c['numero']){
            echo json_encode($c['ultimo_movimiento']);
        }
    }
}
